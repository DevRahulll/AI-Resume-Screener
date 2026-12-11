import { prisma } from "@/lib/db";
import { createSession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function POST() {
    const guest = await prisma.user.create({
        data: { name: "Guest", isGuest: true },
    });

    await createSession(guest.id);

    return NextResponse.json({ ok: true });
}
