import { prisma } from "@/lib/db";
import { createSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json();
    const email = String(body.email ?? "")
        .trim()
        .toLowerCase();
    const password = String(body.password ?? "");

    //add rate limiter here

    const user = await prisma.user.findUnique({ where: { email } });

    //same message for 'no such user' and wrong password
    const passwordOk = user?.password
        ? await bcrypt.compare(password, user.password)
        : false;
    if (!user || !passwordOk) {
        return NextResponse.json(
            { error: "Invalid email or password." },
            { status: 401 },
        );
    }

    await createSession(user.id);

    return NextResponse.json({ ok: true });
}
