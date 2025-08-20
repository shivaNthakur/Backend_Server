import dotenv from "dotenv";
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB = async () => {
    try{
       // console.log("Connecting to MongoDB URI: ", process.env.MONGODB_URI);
await mongoose.connect(process.env.MONGODB_URI);

       // console.log(`\n MongoDB connected ! DB host: ${connectionInstance}`);
        
    } catch(error) {
        console.log("MongoDB Connection error", error);
        process.exit(1);
        
    }
    
}

export default connectDB;