const { createClient } = require('redis')

const redisClient = createClient({
    url: "redis://localhost:6379",
    socket: {
        reconnectStrategy: (retries, cause) => {
            const jitter = Math.floor(Math.random() * 100)

            const delay = Math.min(Math.pow(2, retries) * 50, 5000)

            const finaldelay = jitter + delay

            console.log(
                `Redis retry: ${retries}, next attempt in ${finaldelay}ms`
            );

            return finaldelay
        }
    }
})

redisClient.on("error", (err) => {
    console.error("Redis client error", err)
})

redisClient.on('ready', () => {
    console.log("Redis is ready")
})

redisClient.on("reconnecting", () => {
    console.log("Redis is reconnecting")
})
const connectRedis = async () => {
    await redisClient.connect()
    console.log("redis connected successfully")
}

const isredisReady = () => {
    return redisClient.isReady
}

module.exports = { redisClient, connectRedis, isredisReady }