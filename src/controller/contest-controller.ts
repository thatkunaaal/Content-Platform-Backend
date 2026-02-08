import type { Request, Response } from "express";
import { createContestBody, ErrorCode } from "../types.js";
import { ZodError } from "zod";
import { StatusCodes } from "http-status-codes";
import { SuccessResponse, ErrorResponse } from "../utils/helper/index.js";
import { createContestService } from "../services/contest-service.js";

async function createContest(req: Request, res: Response) {
  try {
    const input = createContestBody.parse(req.body);
    const user = req.user;

    if (!user) {
      ErrorResponse.error = ErrorCode.INVALID_REQUEST;

      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    const contest = await createContestService({
      title: input.title,
      description: input.description,
      start_time: input.startTime,
      end_time: input.endTime,
      creator_id: user?.id,
    });

    SuccessResponse.data = {
      id: contest.id,
      title: contest.title,
      description: contest.description,
      creator_id: contest.creator_id,
      start_time: contest.start_time,
      end_time: contest.end_time,
    };

    return res.status(StatusCodes.CREATED).json(SuccessResponse);
  } catch (error) {
    console.log(error);
    if (error instanceof ZodError) {
      ErrorResponse.error = ErrorCode.INVALID_REQUEST;

      return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
    }

    ErrorResponse.error = ErrorCode.INTERNAL_SERVER_ERROR;

    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
  }
}

export { createContest };
