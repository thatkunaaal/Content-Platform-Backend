import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { SuccessResponse, ErrorResponse } from "../utils/helper/index.js";

function getInfo(req: Request, res: Response) {
  SuccessResponse.data = { message: "API is Live!" };

  return res.status(StatusCodes.OK).json(SuccessResponse);
}

export { getInfo };
