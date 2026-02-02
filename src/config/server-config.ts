import dotenv from "dotenv";

dotenv.config();

function requireEnv(key: string) {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is not present inside .env file`);
  }

  return value;
}

export const Server = {
  PORT: requireEnv("PORT"),
  SALT_ROUNDS: requireEnv("SALT_ROUNDS"),
  PRIVATE_KEY: requireEnv("PRIVATE_KEY")
};
