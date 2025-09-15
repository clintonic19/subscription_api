import User from "../models/user.models.js";

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('-password'); // Exclude password field
        res.status(200).json(
            {
            status: true,
            message: "Users fetched successfully",
            data: users
        }
        );        
    } catch (error) {
        next(error);        
    }
}

export const getUserById = async(req, res, next) => {
    try {
        
        const userId = req.params.id;

        const user = await User.findById(userId).select('-password'); // Exclude password field
        if (!user) {
            return res.status(404).json({ 
                status: false,
                message: "User not found" 
            });
        }

        res.status(200).json({
            status: true,
            message: "User fetched successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
}