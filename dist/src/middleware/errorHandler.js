export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(statusCode, message, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}
export const errorHandler = async (c, next) => {
    try {
        await next();
    }
    catch (error) {
        console.error("Error:", error);
        // Handle known errors
        if (error instanceof AppError) {
            return c.json({
                success: false,
                error: {
                    message: error.message,
                    code: error.statusCode,
                },
            }, error.statusCode);
        }
        // Handle Prisma errors
        if (error.code) {
            let statusCode = 500;
            let message = "Database error";
            switch (error.code) {
                case "P2002":
                    statusCode = 409;
                    message = "A record with this information already exists";
                    break;
                case "P2025":
                    statusCode = 404;
                    message = "Record not found";
                    break;
                default:
                    message = "Database operation failed";
            }
            return c.json({
                success: false,
                error: {
                    message,
                    code: statusCode,
                },
            }, statusCode);
        }
        // Handle validation errors
        if (error.name === "ZodError") {
            return c.json({
                success: false,
                error: {
                    message: "Validation failed",
                    details: error.errors,
                    code: 400,
                },
            }, 400);
        }
        // Handle JWT errors
        if (error.name === "JsonWebTokenError") {
            return c.json({
                success: false,
                error: {
                    message: "Invalid token",
                    code: 401,
                },
            }, 401);
        }
        if (error.name === "TokenExpiredError") {
            return c.json({
                success: false,
                error: {
                    message: "Token expired",
                    code: 401,
                },
            }, 401);
        }
        // Generic error
        return c.json({
            success: false,
            error: {
                message: process.env.NODE_ENV === "development" ? error.message : "Internal server error",
                code: 500,
            },
        }, 500);
    }
};
export const successResponse = (data, message) => ({
    success: true,
    data,
    message,
});
export const errorResponse = (message, code = 400) => ({
    success: false,
    error: {
        message,
        code,
    },
});
