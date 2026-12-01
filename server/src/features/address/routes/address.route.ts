import express from "express"
import { fetchAddresses, create } from "../controllers/address.controller.js";
import { validateToken } from "../../../middlewares/authenticate.middleware.js";
import { validate } from "../../../middlewares/validate.middleware.js";
import { AddressSchema } from "../types/LocationRequest.types.js";
const router = express.Router(); 

router.post("/", validate(AddressSchema),validateToken,create);
router.get("/", validateToken,fetchAddresses);


export default router; 