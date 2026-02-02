import * as z from "zod";

const ErrorCode = {
  INVALID_REQUEST: "INVALID_REQUEST",
  EMAIL_ALREADY_EXISTS: "EMAIL_ALREADY_EXISTS",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
};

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

type User = z.infer<typeof User>;
type UserLogin = z.infer<typeof UserLogin>;

export type { User, UserLogin };
export { User as UserSchema, UserLogin as UserLoginSchema, ErrorCode };
