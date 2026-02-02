import bcrypt from "bcrypt";
import { Server } from "../../config/server-config.js";

async function generateHash(plainPassword: string): Promise<string> {
  return new Promise((res, rej) => {
    bcrypt.hash(
      plainPassword,
      +Server.SALT_ROUNDS ,
      (err, hashPassword) => {
        if (err) rej(err);

        res(hashPassword);
      },
    );
  });
}

export { generateHash };
