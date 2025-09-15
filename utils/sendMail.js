import dayjs from "dayjs";
import { emailTemplates } from "../email-templates/email-templates.js";
import { accountEmail, transporter } from "../config-files/nodemailer.js";

export const sendEmailReminder = async (to, subscription, type ) => {
    try {
        if(!to || !type) throw new Error("Missing required parameters");

       const template = emailTemplates.find(t => t.label === type);
       if(!template) throw new Error("Invalid email template type");

       const mailInfo = {
        userName: subscription.user.name,
        subscriptionName: subscription.name,
        renewalDate: dayjs(subscription.renewalDate).format("MMMM D, YYYY"),
        planName: subscription.name,
        price: `${subscription.price} ${subscription.currency} (${subscription.frequency})`,
        paymentMethod: subscription.paymentMethod,
       };

       const message = template.generateBody(mailInfo);
       const subject = template.generateSubject(mailInfo);

       // Send the email using your preferred email service
       // For example, using nodemailer:
       const mailOptions = {
        from: accountEmail, // Your email address
        to: to, // Recipient's email address
        subject: subject,
        html: message,
       };

       transporter.sendMail(mailOptions, (error, info) =>{
        if(error){
            console.error("Error sending email:", error);
        } else {
            console.log("Email sent successfully:", info.response);
        }
       })
        
    } catch (error) {
        console.error("Error sending email reminder:", error);
    }
}