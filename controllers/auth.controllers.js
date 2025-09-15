import express from 'express';
import mongoose from  'mongoose';
import User from '../models/user.models.js';
import { hashPassword, comparePassword, generateToken } from '../utils/hashPassword.js';
import { token } from 'morgan';
// import jwt from 'jsonwebtoken';

// Controller for user registration
export const register = async( req, res, next) => { 
    // const session = await mongoose.startSession();
    // session.startTransaction();
    
    try {

        // Extract name, email, and password from request body
        const { name, email, password } = req.body

        // If any field is missing
        if( !name || !email || !password ){
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if( existingUser ){
            return res.status(409).json({ message: "User already exists" });
        }

        // Hash the password
        const hashedPassword = await hashPassword(password);
        if (!hashedPassword) {
            return res.status(500).json({
                status: "false",
                message: "Error hashing password"
            });
        }
        
        // Create a new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        // Respond with success message
        // Note: Do not send the password back in the response
        if(newUser){
            //generate JWT token
            generateToken(newUser._id, res);
        }

        // const token = jwt.sign( { userId: newUser._id }, process.env.JWT_SECRET, {
        //     expiresIn: "7d",
        //    });

        await newUser.save();
        // await session.commitTransaction();
        // session.endSession();

        return res.status(201).json({ 
            status: true,
            message: "User registered successfully",
            user: {
                token,
                ...newUser._doc,
                password: undefined // Exclude password from the response   
                }
         });

    } catch (error) {
        // await session.abortTransaction();
        // session.endSession();
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
 }

 // Controller for user login
export const login = async( req, res) => { 
    try {
         const { email, password } = req.body;

        // Validate input
        if ( !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        //check for password strength
        if(password.length < 6){
            return res.status(400).json({ 
                message: "Password must be at least 6 characters long" 
            });
        }

        // Check if user already exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                status: "false", 
                message: "Invalid email and password"
             });
        }
        // Compare the provided password with the stored hashed password
        // Using the comparePassword function to check if the password matches
        const isPasswordMatch = await comparePassword(password, user?.password); // Compare the password with the hashed password
       
        if (!isPasswordMatch) {
            return res.status(401).json({
                status: "false",
                message: "Invalid email and password"
            });
        }
        const token = generateToken(user._id, res); // Generate JWT token for the user
        
        // Respond with success message
        res.status(200).json({ 
            status: true,
            message: "User logged in successfully",
            user: {
                ...user._doc,
                password: undefined // Exclude password from the response
            },
            token: token // Send the token in the response
        })
    } catch (error) {
        console.error("Error in loginUser:", error.message);
        res.status(500).json({ 
            status: false, 
            message: "Internal server error" 
        });        
    }
 };

// Controller for user logout
export const logout = async( req, res) => { 
    try {   
    res.cookie("token", "", {httpOnly: true, expires: new Date(0)}); // Clear the token cookie
    res.status(200).json({success: true, message: 'Logout successful'});
    
    } catch (error) {
        console.log("Error in logoutUser:", error.message);
        res.status(500).json({
            status: false, 
            message: "Internal server error" 
        });
    }
 };

