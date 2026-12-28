import { urlencoded } from "express";
import jwt from "jsonwebtoken";

const genToken = async(userId) =>{
    try {
        let token = await jwt.sign({userId},process.env.JWT_SEVRET,{expiresIn:"7d"});
        return token;
    } catch (error) {
        console.log("token erroe")
    }
}

export default genToken;