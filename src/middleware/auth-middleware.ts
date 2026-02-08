import type { Request, Response, NextFunction } from "express";
import ErrorResponse from "../utils/helper/error-response.js";
import { ErrorCode } from "../types.js";
import { StatusCodes } from "http-status-codes";
import { validateToken } from "../services/auth-services.js";

async function decodeToken(req: Request, res: Response, next: NextFunction) {
  if (!req.header) {
    ErrorResponse.error = ErrorCode.UNAUTHORIZED;

    return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
  }

  const authorizationToken = req.get("Authorization");

  if (!authorizationToken) {
    ErrorResponse.error = ErrorCode.UNAUTHORIZED;

    return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
  }

  const [_, token] = authorizationToken.split(" ");

  if (!token) {
    ErrorResponse.error = ErrorCode.UNAUTHORIZED;

    return res.status(StatusCodes.UNAUTHORIZED).json(ErrorResponse);
  }

  const user = await validateToken(token);

  if (user.role != "creator") {
    ErrorResponse.error = ErrorCode.FORBIDDEN;

    return res.status(StatusCodes.FORBIDDEN).json(ErrorResponse);
  }

  req.user = user;

  next();
}

export { decodeToken };
