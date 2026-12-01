import express from "express"; 
const router = express.Router(); 
import { validateToken } from "../../../middlewares/authenticate.middleware.js";
import { validate } from "../../../middlewares/validate.middleware.js";
import { createRatingSchema } from "../schema/rating.schema.js";
import { create } from "../../vendors/controllers/vendor.controller.js";

router.post("/:vendorId", validate(createRatingSchema), validateToken, create); 


export default router; 
