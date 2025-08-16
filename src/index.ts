import express from "express";
import jwt from "jsonwebtoken";
import { compare, hash } from "bcrypt";
import { UserModel } from "./db.js";
import { JWT_SECRET } from "./config.js";
import type { ObjectId } from "mongoose";

const app = express();
app.use(express.json());


app.post("/api/v1/signup",async (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    const hashedpassword = await hash(password,6);

    try{
        await UserModel.create({
            username,
            password : hashedpassword
        })
        res.json({
            message:"signedup"
        })
    }catch(e){
        res.status(411).json({
            error: "error in inputs"
        })
    }
})

app.post("/api/v1/sigin",async(req,res)=>{
    const username:string = req.body.username;
    const password:string = req.body.password;
    const user = await UserModel.findOne({
        username,
    })
    if(!user){
        res.json({
            message:"user does not exists"
        })
    }
    const comparison = await compare(password,user.password as string);
    if(comparison){
        const token = jwt.sign({
            id : user._id
        },JWT_SECRET)
        res.json({
            token
        })    
    }else{
        res.json({
            message:"incorrect creds"
        })
    }
    
    
})

app.post("/api/v1/content",(req,res)=>{
    
})

app.get("/api/v1/content",(req,res)=>{
    
})

app.delete("api/v1/content",(req,res)=>{

})

app.post("/api/v1/brain/share",(req,res)=>{

})

app.get("/api/v1/brain/:shareLink",(req,res)=>{

})

app.listen(3000);