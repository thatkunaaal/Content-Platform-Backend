import type { RequestUser } from "../../src/types.js";

declare global {
  namespace Express {
    interface Request {
      user?: RequestUser;
    }
  }
}
