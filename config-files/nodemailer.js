import nodemailer from 'nodemailer';


export const accountEmail = 'clintonictendency@gmail.com';


// Create a transporter using Gmail SMTP
export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: accountEmail,
        pass: process.env.APP_PASSWORD
    }
})