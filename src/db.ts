import mongoose, { model, Schema, Types } from "mongoose";
import { MONGO_URL } from "./config.js";

mongoose.connect(MONGO_URL);



const UserSchema = new  Schema({
    username:{type:String,require:true,unique:true},
    password : {type:String,require:true}
})

const ContentSchema = new Schema({
    link : String,
    type : String,
    title : String,
    tags : [{type : Types.ObjectId, ref : "Tags"}],
    userId : {type : Types.ObjectId, ref:"User"}
}) 

const TagsSchema = new Schema({
    title : String
})

const LinkSchema = new Schema({
    hash : String,
    userId : {type: Types.ObjectId, ref : "User"}
})

export const UserModel = model("User",UserSchema);
export const ContentModel = model("Content",ContentSchema);
export const TagsModel = model("Tags",TagsSchema);
export const LinkModel = model("Link",LinkSchema);