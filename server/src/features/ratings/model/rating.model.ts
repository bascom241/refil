import mongoose, {Schema} from "mongoose"



const ratingSchema = new Schema({
    user: {
        type:Schema.Types.ObjectId, 
        required: [true, "user id is required"]
    }, 

    vendor: {
        type: Schema.Types. ObjectId , 
        required: [true, "vendorid is required"]
    }, 
    comment: {
        type: String, 
        required: false,
        default: ""
    }, 
    ratingNumber: {
        type:Number, 
        required: false, 
        default: 0, 
        max:5
    }
}, {timestamps: true})


export default mongoose.model("Rating", ratingSchema); 
