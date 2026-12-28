import genToken from "../config/token.js";
import User from "../model/user.model";

export const signUp = async(req, res) => {
    try {
        let {name, email, password} = req.body;
        let existUser = await User.findOne({email});
        if(existUser){
            return res.status(400).json({message: "User is already exist!! Try another email"});
        }
        let hashPassword = await bcrypt.hash(password,8);
        let user = await User.create({name, email, password:hashPassword});
        let token = await genToken(user_.id);
        res.cookie("token",token,{
            httpOnly: true,
            secure: process.env.NODE_ENVIROMENT = "production",
            sameSite: strict,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.status(201).json(user);
    
    } catch (error) {
        return res.status(500).json({massage:`signUp error ${error}`})
    }
}