import {z} from "zod"

export const createRatingSchema = z.object({
    body:z.object({
         ratingNumber: z.number().max(5, "Rating cannot be more than 5").optional(), 
         comment:z.string().optional(), 
         vendorId:z.string()
    })
})

export type CreateRatingInput = z.infer<typeof createRatingSchema>["body"]