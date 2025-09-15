import e from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.models.js";

// Middleware to check for authorization
export const authorization = async (req, res, next ) =>{
    try {
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization.split(" ")[1];
        }

        if(!token){
            return res.status(401).json({
                status: false,
                message: "Unauthorized User",
                error: "No token provided"
            })
        }

        // Verify the token and decode it 
        const decoded = jwt.verify(token, process.env.JWT_SECRET); 
        
        const user = await User.findById(decoded.userId); // Find the user by ID
        
        // If user not found
        if(!user){
            return res.status(401).json({
                status: false,
                message: "Unauthorized User",
                error: "User not found"
            })
        }

        req.user = user; // Attach user to request object
        next();

    } catch (error) {
        console.error("Authorization error:", error.message);
        res.status(401).json({ 
            status: false,
            message: "Unauthorized" ,
            error: error.message
        });
    }
};