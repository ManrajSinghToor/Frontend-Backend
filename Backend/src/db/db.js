import mongoose from "mongoose"
import { DB_Name } from "../constants.js"

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`) //Use of await make Code wait Until DB connects
        console.log(`MongoDB Connected!! DB Host : ${connectionInstance.connection.host}`)
    }
    catch (err) {
        console.error("Error: ", err)
        process.exit(1)
    }
}

export default connectDB;