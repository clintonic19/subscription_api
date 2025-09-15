import mongoose from "mongoose";
const { Schema, model } = mongoose;

const userSchema = new Schema({
    name: {
        type: String,
        required: [ true, 'Name is required' ],
        trim: true,
        minlength: 3,
        maxlength: 50
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [ /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address' ]
    },

    password: {
        type: String,
        required: [ true, 'Password is required' ],
        minlength: 6,
    },

}, { timestamps: true });

const User = model("User", userSchema);

export default User;