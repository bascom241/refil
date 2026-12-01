import mongoose, {Schema} from "mongoose"



const vendorSchema = new Schema({

    userId: {
        type: Schema .Types.ObjectId,
        ref:"User", 
        required: [true, "userid is required"] 
    }, 


    name:{
        type: String, 
        required: [true, "vendor name is required"]
    }, 
    description: {
        type: String, 
        required: [true, "vendor description is required"]
    },

    profile: {
        type: String,
        required: false
    },

    isVerified: {
        type: Boolean, 
        default: false
    }, 



    avgRating: {
        type: Number, 
        default: 0.00
    }

}, {timestamps: true})


export default mongoose.model("Vendor", vendorSchema)