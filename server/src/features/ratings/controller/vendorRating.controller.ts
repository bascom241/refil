import type {Response, Request, NextFunction} from "express"
import type { ValidateRequestType } from "../../../middlewares/authenticate.middleware.js";
import type { CreateRatingInput } from "../schema/rating.schema.js";
import { rateVendor } from "../service/vendorRating.service.js";



export async function rate (req:ValidateRequestType , res: Response, next: NextFunction) {
    try {
        const userId = (req.user as {id: string }).id; 
        const {vendorId} = req.params
        const {ratingNumber , comment}  = req.body;
        if (typeof vendorId !== "string") {
            throw new Error("Vendor ID is required")
        }
        const dataToSend: CreateRatingInput = {
            vendorId,
            ratingNumber, 
            comment
        }
        await rateVendor(dataToSend,userId)
        res.status(201).json({success: true, message:"rated successfully"})
    } catch (error) {
        next(error)
    }
}