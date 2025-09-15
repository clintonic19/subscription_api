import Subscription from '../models/subscriptions.models.js';
import { client } from '../config-files/upstash.js';

// Create a new subscription
const SERVER_URL = 'http://localhost:3000'

export const createSubscriptions = async(req, res, next)=>{
    try {
        const subscription = await Subscription.create({
                ...req.body,
                userId: req.user._id
        });

        // SEND REMINDER
        await client.trigger({
            // url: process.env.SERVER_URL + '/workflows/send-reminders',
            url: `${SERVER_URL}/workflows/subscriptions/send-reminders`,

            body: {
                subscriptionId: subscription._id
            },
            headers:{
                'content-type': 'application/json'
            },
            retries: 0,
        })


        res.status(201).json({
            success: true,
            data: subscription
        })
    } catch (error) {
        next(error);
        
    }
};

//Get all subscriptions by a User

export const getUserSubscriptions = async(req, res, next) => {
    try {

        if(req.user.id !== req.params.id){
            return res.status(403).json({
                success: false,
                message: "Forbidden: You can only access your own subscriptions"
            });
        }
            
        const subscriptions = await Subscription.find({ userId: req.user._id });
        res.status(200).json({
            success: true,
            data: subscriptions
        });
    } catch (error) {
        next(error);
    }
}