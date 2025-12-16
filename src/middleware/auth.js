import jwt from "jsonwebtoken";
import User from "../models/User.js";


export const protect = async(req,res,next)=>{
    try{
       const header = req.headers.authorization;
       if(!header || !header.startWith("Bearer")){
        return res.status(401).json({ok:false,message:"No token"});
       }
       const token = header.split("")[1];
       const decoded = jwt.verify(token,process.env.JWT_SECRET);

       const user = await User.findByPk(decoded.id);
       if(!user) return res.status(403).json({ ok: false, message: "Forbidden" });

       req.user = user
       next()
    }catch(err){
        return res.status(403).json({ ok: false, message: "Invalid token" });
    }
}