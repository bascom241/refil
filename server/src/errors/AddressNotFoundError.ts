import { AppError } from "./AppError.js";
import { ErrorCode } from "./errorCodes.js";


export class AddressNotFoundError extends AppError {
    constructor(message = "address not found"){
        super(message, 404,ErrorCode.RESOURCE_NOT_FOUND)
    }
}