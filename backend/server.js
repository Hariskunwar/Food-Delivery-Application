 import express from "express";
 import cors from "cors"
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import "dotenv/config"


 const app=express();
 const PORT=process.env.PORT||4000;

 app.use(express.json())
 app.use("/images",express.static("uploads"))
 app.use(cors());

 connectDB()

 //api endpoints
app.use("/api/food",foodRouter)
app.use("/api/user",userRouter)


 app.get('/',(req,res)=>{
    res.send("API working");
 })


 app.listen(PORT,()=>{
    console.log(`Server started on the http://localhost:${PORT}`);
    
 })

 //mongodb+srv://admin:admin@cluster0.atcoy1l.mongodb.net/