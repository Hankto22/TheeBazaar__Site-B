import { SignJWT, jwtVerify } from "jose";
const SECRET = new TextEncoder().encode(process.env.JWT_SECRET_KEY);
export async function signJwt(payload) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("7d")
        .sign(SECRET);
}
export async function verifyJwt(token) {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
}
