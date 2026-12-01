
import type { LocationResponse } from "../../address/types/LocationResponse.js"

export interface VendorResponse {
    name:string
    description: string
    profile?:string
    address: LocationResponse
    
}