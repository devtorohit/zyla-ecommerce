const crypto = require('crypto')
const {redisClient} = require('../config/redis')


const acquireLock = async (lockKey , ttl = 30000) => {
    const token = crypto.randomUUID()

    const result = await redisClient.set(lockKey , token , {NX:true , PX:ttl})

    if(result != "OK"){
        return null
    }

    return token
}

const releaseLock = async (lockKey , token) => {
    
    const script = `
        if redis.call("GET" , KEYS[1]) == ARGV[1] then
            return redis.call("DEL" , KEYS[1])
        else
            return 0
        end
    `

    return await redisClient.eval(script , {
        keys:[lockKey],
        arguments:[String(token)]
    })
}

const renewLock = async (lockKey , token , ttl=30000)=>{

    const script = `
        if redis.call("GET" , KEYS[1]) == ARGV[1] then
            return redis.call("PEXPIRE" , KEYS[1] , ARGV[2])
        else
            return 0
        end
    `

    return await redisClient.eval(script , {
        keys:[lockKey],
        arguments:[String(token) , String(ttl)]
    })
}

module.exports = {acquireLock , releaseLock , renewLock}