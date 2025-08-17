import type { Request,Response,NextFunction } from "express";
import { JWT_SECRET } from "./config.js";
import  jwt  from "jsonwebtoken";

export interface request extends Request{
    userId?:string
}
interface jwtpayload {
    id : string
}

export function userAuth(req: request,res:Response,next:NextFunction){
    const token = req.headers["authorization"]?.split(" ")[1];
    const decode = jwt.verify(token as string,JWT_SECRET) as jwtpayload;
    if(decode){
        req.userId = decode.id as string;
        next();
    }else{
        res.json({

        })
    }
}