import bcrypt from "bcryptjs";
export const isValidPassword = (password: string) => password.length >= 8;
export const hashPassword = (password: string) => bcrypt.hash(password, 12);
export const verifyPassword = (password: string, hash: string) => bcrypt.compare(password, hash);
