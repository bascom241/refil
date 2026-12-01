import { z } from "zod"



export const createVendorSchema = z.object({
    name: z.string().min(3, "name must be three characters or more"),
    description: z.string().max(50, "description cannot be more than 50 characters")
})

export type VendorDto = z.infer<typeof createVendorSchema>