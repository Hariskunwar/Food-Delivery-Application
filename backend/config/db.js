import mongoose from "mongoose";

export const connectDB=()=>{
    mongoose.connect('mongodb+srv://admin:admin@cluster0.atcoy1l.mongodb.net/food-del')
                        .then(()=>{
                            console.log("DB connected");
                            
                        })
                        .catch((err)=>{
                            console.log(err);
                            
                        })
                    }