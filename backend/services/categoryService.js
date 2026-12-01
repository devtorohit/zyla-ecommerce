const Category = require("../models/Category");
const { createCategoryTree } = require("../utils/CreateCategoryTree");

const {
    isredisReady,
    redisClient
} = require("../config/redis");

const {
    acquireLock,
    releaseLock
} = require("../utils/dustributedLock");

const {
    startHeartBeatlock
} = require("../utils/lockHearbeat");


const CATEGORY_CACHE_KEY = "category:v1:menu";
const CATEGORY_ACQUIRE_LOCK_KEY = "lock:category:v1:menu";

const MAX_ATTEMPTS = 10;
const LOCK_MAX_DELAY = 200;
const LOCK_TTL = 30000;
const CACHE_TTL = 600;

const inflightrequests = new Map();


async function rebuildCatgeoryCache() {

    console.log("MONGODB QUERY EXECUTED:", process.pid);

    const allCategories = await Category.find().lean();

    const finalTree = createCategoryTree(allCategories);

    return finalTree;
}


async function getCatgeoryTreeWithLock() {

    try {

        // STEP 1: Initial Redis cache check

        if (isredisReady()) {

            try {

                const cacahedata = await redisClient.get(CATEGORY_CACHE_KEY);

                if (cacahedata) {

                    console.log("CACHE HIT");

                    return JSON.parse(cacahedata);
                }

                console.log("CACHE MISS");

            } catch (error) {

                console.error("REDIS GET ERROR:", error.message);
            }

        } else {

            console.log("CACHE BYPASSING: REDIS UNAVAILABLE");
        }


        // STEP 2: Local request coalescing

        const existingpromise = inflightrequests.get(CATEGORY_CACHE_KEY);

        if (existingpromise) {

            console.log("REQUEST COALESCING: REUSING EXISTING PROMISE");

            return await existingpromise;
        }


        console.log("REQUEST COALESCING: CREATING NEW PROMISE");

        const promise = getCategoryTreeAfterLock();

        inflightrequests.set(CATEGORY_CACHE_KEY, promise);


        try {

            return await promise;

        } finally {

            inflightrequests.delete(CATEGORY_CACHE_KEY);
        }

    } catch (error) {

        console.error("CATEGORY SERVICE ERROR:", error);

        throw error;
    }
}


async function getCategoryTreeAfterLock() {

    // STEP 1: Redis unavailable fallback

    if (!isredisReady()) {

        console.log("REDIS UNAVAILABLE: DIRECT MONGODB FALLBACK");

        return await rebuildCatgeoryCache();
    }


    // STEP 2: Distributed lock acquisition

    let locktoken = null;

    for (
        let attempts = 1;
        attempts <= MAX_ATTEMPTS;
        attempts++
    ) {

        locktoken = await acquireLock(
            CATEGORY_ACQUIRE_LOCK_KEY,
            LOCK_TTL
        );

        if (locktoken) {

            console.log("DISTRIBUTED LOCK ACQUIRED:", process.pid);

            break;
        }

        console.log(`LOCK BUSY: RETRY ${attempts}`);

        // Recheck cache while waiting

        if (isredisReady()) {

            try {

                const cachedData = await redisClient.get(CATEGORY_CACHE_KEY);

                if (cachedData) {

                    console.log("CACHE HIT WHILE WAITING FOR LOCK");

                    return JSON.parse(cachedData);
                }

            } catch (error) {

                console.error("REDIS WAIT CHECK ERROR:", error.message);
            }
        }

        if (attempts < MAX_ATTEMPTS) {

            const jitter = Math.floor(Math.random() * 100);

            const delay = LOCK_MAX_DELAY + jitter;

            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }


    if (!locktoken) {

        throw new Error("Unable to acquire category distributed lock");
    }


    // STEP 3: Double-check Redis after acquiring lock

    let heartBeat;

    try {

        if (isredisReady()) {

            try {

                const cachedData = await redisClient.get(CATEGORY_CACHE_KEY);

                if (cachedData) {

                    console.log("CACHE HIT AFTER LOCK ACQUISITION");

                    return JSON.parse(cachedData);
                }

            } catch (error) {

                console.error("REDIS DOUBLE-CHECK ERROR:", error.message);
            }
        }


        // STEP 4: Start heartbeat

        heartBeat = startHeartBeatlock(
            CATEGORY_ACQUIRE_LOCK_KEY,
            locktoken,
            LOCK_TTL,
            5000
        );

        console.log("LOCK HEARTBEAT STARTED:", process.pid);


        // STEP 5: MongoDB rebuild

        const finalTree = await rebuildCatgeoryCache();


        // STEP 6: Stop heartbeat

        await heartBeat.stop();

        if (heartBeat.isLockLost()) {

            console.error("LOCK LOST: CACHE PUBLISHING SKIPPED");

            return finalTree;
        }


        // STEP 7: Publish cache only if we still own the lock

        if (isredisReady()) {

            const script = `
                if redis.call("GET", KEYS[1]) == ARGV[1] then
                    redis.call("SET", KEYS[2], ARGV[2], "EX", ARGV[3])
                    return 1
                else
                    return 0
                end
            `;

            const published = await redisClient.eval(script, {

                keys: [
                    CATEGORY_ACQUIRE_LOCK_KEY,
                    CATEGORY_CACHE_KEY
                ],

                arguments: [
                    String(locktoken),
                    JSON.stringify(finalTree),
                    String(CACHE_TTL)
                ]
            });


            if (published === 1) {

                console.log("CATEGORY CACHE PUBLISHED");

            } else {

                console.log("CACHE NOT PUBLISHED: LOCK OWNERSHIP LOST");
            }
        }

        return finalTree;

    } finally {

        // STEP 8: Always stop heartbeat and release lock

        if (heartBeat) {

            await heartBeat.stop();
        }

        try {

            const released = await releaseLock(
                CATEGORY_ACQUIRE_LOCK_KEY,
                locktoken
            );

            console.log("LOCK RELEASE RESULT:", released);

        } catch (error) {

            console.error("LOCK RELEASE ERROR:", error.message);
        }
    }
}


module.exports = {
    getCatgeoryTreeWithLock
};