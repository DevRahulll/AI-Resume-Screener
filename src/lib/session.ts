import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { prisma } from "./db";

const COOKIE_NAME = "session_ai_resume";
const EXPIRY = 3 * 24 * 60 * 60;

function getSecret() {
    const secret = process.env.AUTH_SECRET;
    if (!secret) throw new Error("AUTH_SECRET is missing in .env");
    return new TextEncoder().encode(secret);
}

//call after /login/signup/guest login :puts a signed token in an httponly cookei
export async function createSession(userId: string) {
    const token = await new SignJWT({ userId })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("3d")
        .sign(getSecret());

    const cookieStore = await cookies(); //cookies in async in modern Next.js
    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true, //js in the browser cannot read it
        sameSite: "lax", //secreu cookies need https. Set COOKIE_SECure=false only when running producation mode on plain http (docker on localhost)
        secure:
            process.env.NODE_ENV === "production" &&
            process.env.COOKIE_SECURE !== "false",
        path: "/",
        maxAge: EXPIRY,
    });
}

export async function deleteSession() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}

// /me
export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, getSecret());

        return await prisma.user.findUnique({
            where: { id: String(payload.userId) },
        });
    } catch {
        return null; // token is expired or was tampered with
    }
}
