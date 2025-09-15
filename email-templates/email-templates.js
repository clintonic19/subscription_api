

export const generateEmailTemplate = ({ userName, subscriptionName, renewalDate, planName,
    price, paymentMethod, accountSettingsLink, supportLink, daysLefts
}) => `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
                <td style="background-color: #4CAF50; padding: 20px; text-align: center; color: white;">
                    <h1> Dear ${userName}, your ${planName} Subscription is Renewing Soon!</h1>
                    <p>Your <strong>${subscriptionName}</strong> subscription will renew on <strong>${renewalDate}</strong>.</p>

                    <table width="100%" cellpadding="10" cellspacing="0" border="0" style="margin-top: 20px; background-color: #f9f9f9; border-radius: 5px;">
                        <tr>
                            <td><strong>Plan:</strong> ${planName}</td>
                        </tr>
                        <tr>
                            <td><strong>Price:</strong> ${price}</td>
                        </tr>
                        <tr>
                            <td><strong>Payment Method:</strong> ${paymentMethod}</td>
                        </tr>
                        <tr>
                            <td><strong>Account Settings:</strong> <a href="${accountSettingsLink}">Manage your account</a></td>
                        </tr>
                        <tr>
                            <td><strong>Support:</strong> <a href="${supportLink}">Contact support</a></td>
                        </tr>
                        <tr>
                            <td><strong>Days Left:</strong> ${daysLefts}</td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

    </div>
`;


export const emailTemplates = [

    {
        label: "7 days before reminder",
        generateSubject: (data) => 
            `Reminder: Your ${data.subscriptionName} Subscription Renews in in 7 days!`,
        generateBody:(data) => generateEmailTemplate({ userName, subscriptionName, renewalDate, planName})
    },

     {
        label: "5 days before reminder",
        generateSubject: (data) => 
            `Reminder: Your ${data.subscriptionName} Subscription Renews in in 5 days!`,
        generateBody:(data) => generateEmailTemplate({ userName, subscriptionName, renewalDate, planName})
    },

     {
        label: "2 days before reminder",
        generateSubject: (data) => 
            `2 days left! ${data.subscriptionName} Subscription Renewal!`,
        generateBody:(data) => generateEmailTemplate({ userName, subscriptionName, renewalDate, planName})
    },

      {
        label: "Final Reminder!",
        generateSubject: (data) => 
            `Final Reminder: ${data.subscriptionName} Renews tomorrow!`,
        generateBody:(data) => generateEmailTemplate({ userName, subscriptionName, renewalDate, planName})
    },

];

