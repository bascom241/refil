import express from "express"
const router = express.Router(); 
import { validateToken } from "../../../middlewares/authenticate.middleware.js";
import { validate } from "../../../middlewares/validate.middleware.js";
import { createVendorSchema } from "../schemas/vendor.schema.js";
import { create } from "../controllers/vendor.controller.js";
import { authorizeRoles } from "../../../middlewares/authorize.middleware.js";
import { UserRole } from "../../../auth/types/UserRole.type.js";

router.post("/",validate(createVendorSchema), validateToken,  authorizeRoles(UserRole.VENDOR), create)

export default router;