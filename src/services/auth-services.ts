import type { User } from "../types.js";
import { createUser } from "../repository/auth-repository.js";
import { generateHash } from "../utils/helper/bcrypt-helper.js";

async function SignupService(data: User) {
  try {
    const hashPassword = await generateHash(data.password);

    data.password = hashPassword;

    const user = await createUser(data);

    return user;
  } catch (error) {
    throw error;
  }
}

export { SignupService };
