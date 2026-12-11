import {
    SignJWT,
    jwtVerify,
} from "jose";

const secret = process.env.JWT_SECRET;

if (!secret || secret.length < 32) {
    throw new Error(
        "JWT_SECRET debe tener al menos 32 caracteres"
    );
}

const SECRET_KEY = new TextEncoder().encode(secret);

export async function generateToken(userId: string) {

    return new SignJWT({})
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime(
            process.env.JWT_EXPIRES_IN || "8h"
        )
        .sign(SECRET_KEY);
}

export async function verifyToken(token: string) {

    const { payload } = await jwtVerify(
        token,
        SECRET_KEY,
        {
            algorithms: ["HS256"],
        }
    );

    if (typeof payload.sub !== "string") {
        throw new Error("Token inválido");
    }

    return {
        sub: payload.sub,
    };
}