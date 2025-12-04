import bcrypt from "bcryptjs";
export const hashPassword = (plain) => {
    return bcrypt.hashSync(plain, 10);
};
export const verifyPassword = (plain, hash) => {
    return bcrypt.compareSync(plain, hash);
};
