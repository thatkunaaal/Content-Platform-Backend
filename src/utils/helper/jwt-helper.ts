import jwt, { type JwtPayload } from "jsonwebtoken";
import { Server } from "../../config/server-config.js";
import type { Role } from "@prisma/client";
import type {jwtPayload} from "../../types.js";

function signToken(id: number, role: Role) {
  const token = jwt.sign({ id, role }, Server.PRIVATE_KEY);

  return token;
}

function decodeToken(bearerToken:string){
  const decodedObj = jwt.verify(bearerToken,Server.PRIVATE_KEY);

  return decodedObj;
}

export { signToken , decodeToken };
