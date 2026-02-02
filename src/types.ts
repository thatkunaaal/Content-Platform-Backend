import * as z from "zod";

const User = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
  role: z.enum(["contestee", "creator"]).optional(),
});

type User = z.infer<typeof User>;

export type { User };
export { User as UserSchema };
