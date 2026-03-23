import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv"

dotenv.config();
async function connectdb(){
    dns.setServers(["1.1.1.1"])
   await mongoose.connect(process.env.Mongo_uri)
   console.log("database coonected")
}

export default connectdb;