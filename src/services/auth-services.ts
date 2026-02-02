import { ErrorCode, type User , type UserLogin} from "../types.js";
import { createUser,checkUser } from "../repository/auth-repository.js";
import { generateHash , comparePassword } from "../utils/helper/bcrypt-helper.js";
import { AppError } from "../utils/error/app-error.js";
import { StatusCodes } from "http-status-codes";
import { signToken } from "../utils/helper/jwt-helper.js";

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

async function loginService(data:UserLogin){
  try {
    const isUserExist = await checkUser(data.email);

    if(!isUserExist){
      throw new AppError(StatusCodes.UNAUTHORIZED,ErrorCode.INVALID_CREDENTIALS);
    }

    const user = isUserExist;

    const checkPassword = await comparePassword(data.password,user.password);

    if(!checkPassword){
      throw new AppError(StatusCodes.UNAUTHORIZED,ErrorCode.INVALID_CREDENTIALS); 
    }

    const jwtToken = signToken(user.id,user.role);

    return jwtToken;

  } catch (error) {
    throw error;
  }
}

export { SignupService, loginService };
