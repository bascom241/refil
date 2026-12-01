import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError.js";
import { ErrorCode } from "../errors/errorCodes.js";
import { AddressNotFoundError } from "../errors/AddressNotFoundError.js";
import { DatabaseError } from "../errors/DatabaseError.js";
import { EmailAlreadyExistsError } from "../errors/EmailAlreadyExistsError.js";
import { EnvError } from "../errors/EnvNotLoadedError.js";
import { ExternalServiceError } from "../errors/ExternalServiceError.js";
import { ForbiddenError } from "../errors/ForbiddenError.js";
import { InternalServerError } from "../errors/InternalServerError.js";
import { NotFoundError, ResourceNotFoundError, UserNotFoundError } from "../errors/NotFoundError.js";
import { RateLimitExceededError } from "../errors/RateLimitExceededError.js";
import { UnAuthenticatedError } from "../errors/UnAuthenticatedError.js";
import { UnAuthorizedError, UnauthorizedError, InvalidCredentialsError } from "../errors/UnAuthorizedError.js";
import { UserExitsError, UserExistsError } from "../errors/UserExitsError.js";
import { UserNotFoundError as AuthUserNotFoundError } from "../errors/UserNotFoundError.js";
import { ValidationError } from "../errors/ValidationError.js";

export const errorMiddleWare = (err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) return next(err);

    if (
        err instanceof AddressNotFoundError ||
        err instanceof DatabaseError ||
        err instanceof EmailAlreadyExistsError ||
        err instanceof EnvError ||
        err instanceof ExternalServiceError ||
        err instanceof ForbiddenError ||
        err instanceof InternalServerError ||
        err instanceof ResourceNotFoundError ||
        err instanceof NotFoundError ||
        err instanceof UserNotFoundError ||
        err instanceof AuthUserNotFoundError ||
        err instanceof RateLimitExceededError ||
        err instanceof UnAuthenticatedError ||
        err instanceof UnauthorizedError ||
        err instanceof UnAuthorizedError ||
        err instanceof InvalidCredentialsError ||
        err instanceof UserExistsError ||
        err instanceof UserExitsError ||
        err instanceof ValidationError ||
        err instanceof AppError
    ) {
        return res.status(err.statusCode).json({
            success: false, error: { code: err.code, message: err.message }
        });
    }

    if (err instanceof ZodError) {
        return res.status(400).json({
            success: false, error: {
                code: ErrorCode.VALIDATION_ERROR,
                message: "Validation failed",
                details: err.issues.map(issue => ({ field: issue.path.join("."), message: issue.message }))
            }
        });
    }

    if (err instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
            success: false, error: {
                code: ErrorCode.VALIDATION_ERROR,
                message: "Validation failed",
                details: Object.values(err.errors).map(issue => ({ field: issue.path, message: issue.message }))
            }
        });
    }

    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({
            success: false, error: { code: ErrorCode.VALIDATION_ERROR, message: `Invalid value for ${err.path}` }
        });
    }

    if (typeof err === "object" && err !== null && "code" in err && err.code === 11000) {
        return res.status(409).json({
            success: false, error: { code: ErrorCode.VALIDATION_ERROR, message: "A record with this value already exists" }
        });
    }

    if (typeof err === "object" && err !== null && "type" in err && err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false, error: { code: ErrorCode.VALIDATION_ERROR, message: "Invalid JSON in request body" }
        });
    }

    console.error(err);
    return res.status(500).json({
        success: false, error: { code: ErrorCode.INTERNAL_ERROR, message: "Internal Server Error" }
    });
};
