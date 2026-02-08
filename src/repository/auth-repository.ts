import { prisma } from "../prisma.js";
import type { User, UserLogin } from "../types.js";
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

async function checkUser(email: string ){

  const user = await prisma.users.findFirst({
    where: {
      email
    }
  });

  return user;
}

async function checkUserByPk(id:number){

  const user = await prisma.users.findFirst({
    where: {
      id
    }
  });

  return user;
}

export { createUser , checkUser , checkUserByPk};
