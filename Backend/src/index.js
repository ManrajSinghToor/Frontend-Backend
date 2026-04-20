import mongoose from 'mongoose';
import {DB_Name} from "./constants.js";
import express from "express"
import connectDB from "./db/db.js";
import 'dotenv/config';
import app from "../src/app.js"

connectDB() //It is written Asynchoronously So it will always return a promise at the end so then catch to handle that:-
.then(()=> {
    const server = app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is Running at Port : http://localhost:${process.env.PORT}`);
    })
    server.on("error", (err) => {
        console.error("Server Error: ", err);
        process.exit(1);
    })
})
.catch((err) => {
    console.log("MongoDB Connection Failed!!: ", err)
})