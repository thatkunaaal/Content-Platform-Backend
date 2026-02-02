import type { Request, Response } from "express";
import { UserSchema, UserLoginSchema, ErrorCode } from "../types.js";
import { SuccessResponse, ErrorResponse } from "../utils/helper/index.js";
import { StatusCodes } from "http-status-codes";
import { SignupService, loginService } from "../services/auth-services.js";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { AppError } from "../utils/error/app-error.js";

async function Signup(req: Request, res: Response) {
  try {
    const user = UserSchema.parse(req.body);

    const result = await SignupService(user);

    SuccessResponse.data = {
      id: result.id,
      name: result.name,
      email: result.email,
      role: result.role,
    };

    return res.status(StatusCodes.CREATED).json(SuccessResponse);
  } catch (error) {
    if (error instanceof ZodError) {
      ErrorResponse.error = ErrorCode.INVALID_REQUEST;

      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        ErrorResponse.error = ErrorCode.EMAIL_ALREADY_EXISTS;

        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
      }
    }

    if (error instanceof Prisma.PrismaClientUnknownRequestError) {
      ErrorResponse.error = ErrorCode.INTERNAL_SERVER_ERROR;

      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }

    console.log(error);
  }
}

async function Login(req: Request, res: Response) {
  try {
    const user = UserLoginSchema.parse(req.body);

    const jwtToken = await loginService(user);

    SuccessResponse.data = {
      token: jwtToken,
    };

    return res.status(StatusCodes.OK).json(SuccessResponse);
  } catch (error) {
    if (error instanceof ZodError) {
      ErrorResponse.error = ErrorCode.INVALID_REQUEST;

      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (error instanceof AppError) {
      ErrorResponse.error = error.message;

      return res.status(error.statusCodes).json(ErrorResponse);
    }
  }
}

export { Signup, Login };
