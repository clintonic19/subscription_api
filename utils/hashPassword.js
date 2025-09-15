import bcrypt  from "bcryptjs";
import jwt from "jsonwebtoken";

// Function to hash a password
export const hashPassword = async (password) =>{
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
    
  } catch (error) {
    console.error("Error hashing password:", error);
    throw new Error("Could not hash password");    
  }

};

// Function to compare a plain password with a hashed password
export const comparePassword = async (password, userPassword ) =>{
  try {
      if(!(password && userPassword)){
        throw new Error("Password is required");
      }
      const isMatch = await bcrypt.compare(password, userPassword);
      return isMatch;
  } catch (error) {
    console.error("Error comparing passwords:", error);
    throw new Error("Could not compare passwords");
  }
};

// Function to generate a JWT token
export const generateToken = ( userId, res ) =>{
try {
   const token = jwt.sign( { userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
   });

   res.cookie("token", token, { 
    httpOnly: true, 
    secure: process.env.NODE_ENV !== "development" ? false : true, 
    sameSite: "Strict" });

   return token;

} catch (error) {
   console.error("Error generating token:", error);
   throw new Error("Could not generate token");
}

};

