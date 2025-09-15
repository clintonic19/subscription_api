import mongoose from "mongoose";
const { Schema, model } = mongoose;

const subscriptionSchema = new Schema({
    name: {
        type: String,
        required: [ true, 'Subscription name is required' ],
        trim: true,
        minlength: 3,
        maxlength: 100
    },

    price: {
        type: Number,
        required: [ true, 'Price is required' ],
        min: [ 0, 'Price must be greater than 0' ]
    },

    currency: {
        type: String,
        enum: ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'NGN'], // Add more currencies as needed
        default: 'NGN'
    },

    frequency: {
        type: String,
        enum: ['yearly', 'monthly', 'weekly', 'daily'],
    },

    category: {
        type: String,
        enum: ['Entertainment', 'Tech', 'Education', 'Health', 'Other'],
        default: 'Other'
    },

    paymentMethod:{
        type: String,
        required: true,
        trim: true,
    },

    status: {
        type: String,
        enum: ['active', 'cancelled', 'expired'],
        default: 'active'
    },

    startDate: {
        type: Date,
        required: true,
        validate:{
            validator: function(value){
                return value <= new Date();
            },
            message: 'Start date cannot be in the future'
        }
    },

    renewalDate: {
        type: Date,
        required: true,
        validate:{
            validator: function(value){
                return value >= this.startDate;
            },
            message: 'Renewal date must be after the start date'
        }
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    }


} , { timestamps: true });


// Auto calculate renewalDate if not provided
subscriptionSchema.pre('save', function(next){
    if(!this.renewalDate){
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        }
        this.renewalDate = new Date(this.startDate); // Initialize with startDate

        // Add the appropriate number of days based on frequency
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]); // Add days based on frequency

    }

    //Auto update status to expired if renewalDate is past
    if(this.renewalDate < new Date()){
        this.status = 'expired';
    }

    // Proceed to save the document
    next(); 
})

const Subscription = model("Subscription", subscriptionSchema);

export default Subscription;