import type { Request, Response, NextFunction } from "express";
import ErrorResponse from "../utils/helper/error-response.js";
import { ErrorCode } from "../types.js";
import { StatusCodes } from "http-status-codes";

function decodeToken(req: Request, res: Response, next: NextFunction) {
  if (!req.header) {
    ErrorResponse.error = ErrorCode.INVALID_REQUEST;

    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  const authorizationToken = req.get("Authorization");

  if(!authorizationToken){
    ErrorResponse.error = ErrorCode.INVALID_REQUEST;

    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }

  const bearerToken = authorizationToken.split(" ")[1];

  

  next();
}

export { decodeToken };
