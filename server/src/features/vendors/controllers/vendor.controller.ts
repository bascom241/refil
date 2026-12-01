import type{ Request, Response, NextFunction } from "express";
import type { ValidateRequestType } from "../../../middlewares/authenticate.middleware.js";
import type { VendorDto } from "../schemas/vendor.schema.js";
import { createVendor } from "../services/vendor.service.js";


export async function create(req: ValidateRequestType, res: Response, next: NextFunction){

    const userId = (req.user as {id: string}).id
    try{
        const dataToSend: VendorDto = req.body;
        const data = await createVendor(dataToSend, userId); 

        res.status(201).json({success: true,data,  message:  "vendor created successfully"})
    }catch(err: any){
        next(err)
    }
}
