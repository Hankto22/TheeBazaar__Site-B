import bcrypt from "bcryptjs";

export const hashPassword = (plain: string) => {
  return bcrypt.hashSync(plain, 10);
};

export const verifyPassword = (plain: string, hash: string) => {
  return bcrypt.compareSync(plain, hash);
};