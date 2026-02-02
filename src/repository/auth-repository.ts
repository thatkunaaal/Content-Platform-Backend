import { prisma } from "../prisma.js";
import type { User } from "../types.js";
import bcrypt from "bcrypt"

async function createUser(data: User) {

  

  const user = await prisma.users.create({
    data: {
        name: data.name,
        email: data.email,
        password: data.password,
        ...(data.role) && ({role: data.role})
     },
  });

  return user;
}

export { createUser };
