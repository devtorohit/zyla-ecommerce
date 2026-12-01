const app = require("./app");
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis')

const PORT = process.env.PORT || 5000;

const serverstartup = async () => {
    try {
        await connectDB()
        
        app.listen(PORT, "0.0.0.0", () => {
           console.log("INSTANCE:", process.pid, "PORT:", PORT);
        });
        
        await connectRedis().catch((error) =>{
            console.log('Redis connection failed' , error.message)
        })
    } catch (error) {
        console.log("Server startup failed:", error);
        process.exit(1);
    }
}

serverstartup()