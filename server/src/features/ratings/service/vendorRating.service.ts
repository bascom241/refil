
import { UserNotFoundError } from "../../../errors/UserNotFoundError.js";
import vendorModel from "../../vendors/models/vendor.model.js";
import ratingModel from "../model/rating.model.js";
import type { CreateRatingInput } from "../schema/rating.schema.js";
import { AppError } from "../../../errors/AppError.js";
import { ErrorCode } from "../../../errors/errorCodes.js";


export async function rateVendor (data: CreateRatingInput,  userId:string){


    const {comment, ratingNumber, vendorId} = data;

    if(!comment || !ratingNumber){
        throw new AppError("rating or comment must be provided", 409, ErrorCode.FORBIDDEN)
    }
    const vendorToRate = await vendorModel.findById(vendorId); 
    if(!vendorToRate){
        throw new UserNotFoundError()
    }
    const hasUserRatedBefore = await ratingModel.findOne({user:userId}); 
    if(hasUserRatedBefore){
        throw new AppError("you have rated the vendor before", 409, ErrorCode.FORBIDDEN)
    }
    const dataToSave = {
        user: userId,
        vendor: vendorId,
        ...(comment !== undefined ? { comment } : {}),
        ...(ratingNumber !== undefined ? { ratingNumber } : {})
    };
    await ratingModel.create(dataToSave); 
}