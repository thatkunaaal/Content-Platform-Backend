import * as z from "zod";

const ErrorCode = {
  INVALID_REQUEST: "INVALID_REQUEST",
  EMAIL_ALREADY_EXISTS: "EMAIL_ALREADY_EXISTS",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
};

const jwtPayload = z.object({
  id: z.number(),
  role: z.enum(["contestee", "creator"]),
});

const requestUser = z.object({
  id: z.number(),
  role: z.enum(["contestee", "creator"]),
  name: z.string(),
  email: z.email(),
});

const User = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(["contestee", "creator"]).optional(),
});

const UserLogin = z.object({
  email: z.email(),
  password: z.string(),
});

const createContestBody = z.object({
  title: z.string(),
  description: z.string(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
});

const createContestInput = z.object({
  title: z.string(),
  description: z.string(),
  start_time: z.date(),
  end_time: z.date(),
  creator_id: z.number(),
});

type User = z.infer<typeof User>;
type UserLogin = z.infer<typeof UserLogin>;
type RequestUser = z.infer<typeof requestUser>;
type CreateContest = z.infer<typeof createContestBody>;
type CreateContestInput = z.infer<typeof createContestInput>

export type { User, UserLogin, RequestUser, CreateContest , CreateContestInput};
export {
  User as UserSchema,
  UserLogin as UserLoginSchema,
  ErrorCode,
  jwtPayload,
  createContestBody,
};
