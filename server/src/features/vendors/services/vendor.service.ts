import authModel from "../../auth/models/auth.model.js";
import type{ VendorDto } from "../schemas/vendor.schema.js";
import { UserExistsError } from "../../../errors/UserExitsError.js";
import vendorModel from "../models/vendor.model.js";
import { fetchUserAddress } from "../../address/services/address.service.js";
import { AddressNotFoundError } from "../../../errors/AddressNotFoundError.js";
import type { VendorResponse } from "../types/vendor.types.js";
import { AppError } from "../../../errors/AppError.js";
import { ErrorCode } from "../../../errors/errorCodes.js";
import type { LocationResponse } from "../../address/types/LocationResponse.js";

export async function createVendor (data: VendorDto, userId: string):Promise<VendorResponse>{
    const {name, description}  = data; 

    const userExist = await authModel.findById(userId); 
    
   

    const vendorExist = await vendorModel.findOne({userId}); 

    if(vendorExist){
        throw new UserExistsError()
    }

    /** Image Processing with cloudfare */

    const vendorAddress = (await fetchUserAddress(userId))[0];
    if (!vendorAddress) {
        throw new AddressNotFoundError("vendor address not found");
    }

    const vendor = await vendorModel.create({
        userId, 
        name,
        description
    }); 


    if(!vendor){
        throw new AppError("Failed to create vendor profile", 404, ErrorCode.RESOURCE_NOT_FOUND)
    }

    return {
        name: vendor.name, 
        description: vendor.description, 
        address: vendorAddress
    }    
}

