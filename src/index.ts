import express from "express";
import jwt from "jsonwebtoken";
import { compare, hash } from "bcrypt";
import { ContentModel, LinkModel, UserModel } from "./db.js";
import { JWT_SECRET } from "./config.js";
import type { Types } from "mongoose";
import { userAuth, type request } from "./middleware.js";
import { random } from "./random.js";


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
    const { username , password} = req.body;
    const user:{"_id":Types.ObjectId;
        "username" : string;
        "password" : string
    } | null = await UserModel.findOne({
        username,
    })
    if(!user){
        res.status(403).json({
            message:"user does not exists"
        })
    }else{
        const comparison = await compare(password,user.password);
        if(comparison && user){
            const token = jwt.sign({
                id : user._id
            },JWT_SECRET)
            res.json({
                token
            })    
        }else{
            res.status(403).json({
                message:"incorrect creds"
            })
        }
    }
})

app.post("/api/v1/content",userAuth,async(req:request,res)=>{
    const {link,type,title,tags} = req.body;
    await ContentModel.create({
        link,
        type,
        title,
        tags,
        userId:req.userId
    })
    res.json({
        message:"content added"
    })
})

app.get("/api/v1/content",userAuth,async (req:request,res)=>{
    const userId = req.userId;
    const content = await ContentModel.find({
        userId
    }).populate("userId","username")

    res.json({
        content
    })
})

app.delete("/api/v1/content",userAuth,async(req:request,res)=>{
    const contentId = req.body.contentId;
    const result=await ContentModel.deleteOne({
        _id:contentId,
        userId:req.userId
    })
    if(result.deletedCount===1){
        res.json({
        message:"deleted document"
        })
    }else{
        res.json({
            message:"trying to delete documnet which does not belong to you"
        })
    }
})

app.post("/api/v1/brain/share",userAuth,async(req:request,res)=>{
    const {share} = req.body;
    if(share){
        const existingLink = await LinkModel.findOne({
            userId:req.userId
        })
        if(existingLink){
            res.json({
                hash:existingLink.hash
            })
            return
        }
        const hash = random(10);
        await LinkModel.create({
            hash,
            userId:req.userId
        })
        res.json({
            hash
        })
    }else{
        await LinkModel.deleteOne({
            userId:req.userId
        })
        res.json({
        message:"Removed link"
    })
    }
    
})

app.get("/api/v1/brain/:shareLink",async (req,res)=>{
    const hash = req.params.shareLink
    const link = await LinkModel.findOne({
        hash
    })
    if(!link){
        res.json({
            message:"sorry incorrect"
        })
        return;
    }

    const content = await ContentModel.find({
        userId:link.userId
    })
    const user = await UserModel.findOne({
        _id:link.userId
    })
    if(!user){
        res.json({
            message:"user not found"
        })
        return
    }
    res.json({
        username:user.username,
        content :content
    })
})

app.listen(3000);