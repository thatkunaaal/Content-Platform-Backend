import jwt from "jsonwebtoken";
import { Server } from "../../config/server-config.js";
import type { Role } from "@prisma/client";

function signToken(id: number, role: Role) {
  const token = jwt.sign({ id, role }, Server.PRIVATE_KEY);

  return token;
}

export { signToken };
