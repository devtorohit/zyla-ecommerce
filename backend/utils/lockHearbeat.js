const {renewLock} = require("../utils/dustributedLock")

function startHeartBeatlock (lockKey , token , ttl=30000 , interval=5000){
    let heartbeatTimer;
    let renewalPromise = null;
    let stopped = false
    let locklost = false

    const stop = async ()=>{
        stopped = true
        if(heartbeatTimer){
            clearTimeout(heartbeatTimer)
        }
        
        if(renewalPromise){
            await renewalPromise
        }
        console.log("LOCK HEARTBEAT STOP")
    }

    const renew = ()=>{
        heartbeatTimer = setTimeout(async ()=>{
            if(stopped) return
            try {
                renewalPromise = renewLock(lockKey , token , ttl)
                const result = await renewalPromise;

                if(result === 1){
                    console.log("LOCK SUCCESSFULLY RENEWEAL")
                }
                else{
                    locklost = true
                    console.log("LOCK OWNERSHIP LOST")
                }
            } catch (error) {
                locklost = true
                console.error("LOCK HEARBEAT ERROR" , error.message)
            }
            finally{
                renewalPromise = null
            }
            // schedule the another renewal only if ownership is healthy
            if(!stopped && !locklost){
                renew()
            }
        },interval)
    }

    renew()

    return  {stop , isLockLost: ()=> locklost}
}

module.exports = {startHeartBeatlock}