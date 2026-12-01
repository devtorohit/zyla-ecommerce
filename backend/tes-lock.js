const {acquireLock , releaseLock} = require('./utils/dustributedLock')
const {connectRedis , redisClient} = require('./config/redis')

async function testLock() {

    try {
        await connectRedis();

        const lockKey = "test:distributed:lock";

        const tokenA = await acquireLock(lockKey , 30000)

        console.log("Token A:", tokenA);

        const tokenB = await acquireLock(lockKey, 30000);

        console.log("Token B:", tokenB);

        const releaseA = await releaseLock(lockKey, tokenA);

        console.log("Release A:", releaseA);''

        const tokenC = await acquireLock(lockKey, 30000);

        console.log("Token C:", tokenC);

    } catch (error) {
        console.error(error);
    } finally {
        if (redisClient.isOpen) {
            await redisClient.quit();
        }
    }
}

testLock();