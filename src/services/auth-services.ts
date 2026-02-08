import { ErrorCode, jwtPayload, type User, type UserLogin } from "../types.js";
import {
  createUser,
  checkUser,
  checkUserByPk,
} from "../repository/auth-repository.js";
import {
  generateHash,
  comparePassword,
} from "../utils/helper/bcrypt-helper.js";
import { AppError } from "../utils/error/app-error.js";
import { StatusCodes } from "http-status-codes";
import { signToken, decodeToken } from "../utils/helper/jwt-helper.js";
import type { JwtPayload } from "jsonwebtoken";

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

async function loginService(data: UserLogin) {
  try {
    const isUserExist = await checkUser(data.email);

    if (!isUserExist) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        ErrorCode.INVALID_CREDENTIALS,
      );
    }

    const user = isUserExist;

    const checkPassword = await comparePassword(data.password, user.password);

    if (!checkPassword) {
      throw new AppError(
        StatusCodes.UNAUTHORIZED,
        ErrorCode.INVALID_CREDENTIALS,
      );
    }

    const jwtToken = signToken(user.id, user.role);

    return jwtToken;
  } catch (error) {
    throw error;
  }
}

async function validateToken(bearerToken: string) {
  try {
    const decodedObj: string | JwtPayload = decodeToken(bearerToken);

    if (!decodedObj) {
      throw new AppError(StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
    }

    const payload = jwtPayload.parse(decodedObj);

    const userId = payload.id;

    const isUserExist = await checkUserByPk(userId);

    if (!isUserExist) {
      throw new AppError(StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
    }

    const user = isUserExist;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  } catch (error) {
    if (error instanceof Error && error.name == "JsonWebTokenError") {
      throw new AppError(StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
    }
    throw error;
  }
}

export { SignupService, loginService, validateToken };
