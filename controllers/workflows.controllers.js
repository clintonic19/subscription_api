import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import dayjs from 'dayjs';

const { serve } = require('@upstash/workflow/express')
import  Subscription  from '../models/subscriptions.models.js';
import { sendEmailReminder } from '../utils/sendMail.js';

const reminder = [7, 5, 2, 1]; // days before renewal to send reminders

// Workflow to check for upcoming renewals and send reminders
export const sendReminders = serve(async(context) =>{
    const { subscriptionId } = context.requestPayload;
    const subscription = await fetchSubscription(subscriptionId, context);
    if(!subscription || subscription.status !== 'active') return;

    // Simulate sending reminder (e.g., via email or SMS)
    console.log(`Reminder sent to user ${subscription.userId} for subscription ${subscription._id}`);

    // Schedule next reminder if the subscription is still active
    const renewalDate = dayjs(subscription.renewalDate);

    // If the renewal date has passed, do not schedule further reminders
    if(renewalDate.isBefore(dayjs())){
        console.log(`Renewal Date for Subscription ${subscription._id} has expired.`);
        return;
    };

    for(const daysBefore of reminder){
        const reminderDate = renewalDate.subtract(daysBefore, 'day');
        //rnewal date = 22 feb, reminderDate = 15 feb 17, 20, 21
        
        // Schedule only if the reminder date is in the future
        if(reminderDate.isAfter(dayjs())){
            await sleepReminder(context, `Reminder ${daysBefore} days before renewal`, reminderDate);
            console.log(`Scheduled reminder for ${daysBefore} days before renewal on ${reminderDate.format('YYYY-MM-DD')}`);
        };

        //trigger reminder
        if(dayjs().isSame(reminderDate, 'day')) {
            await triggerReminderWorkflow(context, `${daysBefore} days before reminder`, reminderDate, subscription);
            console.log(`Triggered reminder for ${daysBefore} days before renewal on ${reminderDate.format('YYYY-MM-DD')}`);
        }

    };
    
});

// Function to fetch subscription details (simulated)
export const fetchSubscription = async(subscriptionId, context) => {
    // Simulate fetching subscription from a database
    return await context.run('get subscription', async () =>{
        return Subscription.findById(subscriptionId).populate('userId', 'name email');
    });
};


//SLEEP REMINDER FUNCTION
export const sleepReminder = async(req, res) =>{
    console.log(`Sleep until ${label} reminder at ${date}`);
    await context.sleepUntil(label, date.toDate());    
};


//Trigger Reminder Workflow
export const triggerReminderWorkflow = async(context, label, subscription) =>{
    await context.run('sleep reminder', label, async () => {
        console.log(`Triggering reminder workflow for ${label} at ${subscription}`);
        // Here you can add code to trigger the actual reminder workflow
        //Send Email/SMS Reminder/Notification

        await sendEmailReminder ({
            to: subscription.user.email,
            type: label,
            subscription: subscription,
        })
    });
}

