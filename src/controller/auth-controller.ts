import type { Request, Response } from "express";
import { UserSchema } from "../types.js";
import { SuccessResponse, ErrorResponse } from "../utils/helper/index.js";
import { StatusCodes } from "http-status-codes";
import { SignupService } from "../services/auth-services.js";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";

async function SignupController(req: Request, res: Response) {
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
      ErrorResponse.error = "INVALID_REQUEST";

      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        ErrorResponse.error = "EMAIL_ALREADY_EXISTS";

        return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
      }
    }

    if (error instanceof Prisma.PrismaClientUnknownRequestError) {
      ErrorResponse.error = "INTERNAL_SERVER_ERROR";

      return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }

    console.log(error);
  }
}

export { SignupController };
