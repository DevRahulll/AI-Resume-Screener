import { prisma } from "@/lib/db";
import { createSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

//POST -> /api/auth/signup
export async function POST(request: Request) {
    const body = await request.json();
    const name = String(body.name ?? "");
    const email = String(body.email ?? "")
        .trim()
        .toLowerCase();
    const password = String(body.password ?? "");

    if (!name || !email || password.length < 5) {
        return NextResponse.json(
            { error: "Enter a valid name, email and password >5" },
            { status: 400 },
        );
    }

    // add singup limit here

    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
        return NextResponse.json(
            { error: "This email is already registered." },
            { status: 409 },
        );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
        data: { name, email, password: hashedPassword },
    });

    await createSession(newUser.id);

    return NextResponse.json({ ok: true });
}
