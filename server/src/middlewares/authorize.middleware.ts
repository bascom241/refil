import type { NextFunction, Response } from "express";
import mongoose from "mongoose";
import { ForbiddenError } from "../errors/ForbiddenError.js";
import { UnAuthenticatedError } from "../errors/UnAuthenticatedError.js";
import userModel from "../features/auth/models/auth.model.js";
import { UserRole } from "../features/auth/types/UserRole.type.js";
import type { ValidateRequestType } from "./authenticate.middleware.js";

// Run after validateToken so the user ID comes from a verified access token.
export const authorizeRoles = (...allowedRoles: UserRole[]) => {
    return async (req: ValidateRequestType, _res: Response, next: NextFunction) => {
        try {
            const userId = typeof req.user === "object" ? req.user?.id : undefined;
            if (typeof userId !== "string" || !mongoose.isValidObjectId(userId)) {
                throw new UnAuthenticatedError();
            }

            const user = await userModel.findById(userId).select("role");
            if (!user) throw new UnAuthenticatedError();
            if (!allowedRoles.some(role => role === user.role)) throw new ForbiddenError();

            next();
        } catch (error) {
            next(error);
        }
    };
};
