import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
export async function POST(request: Request) { const { email, password } = await request.json(); const user = email ? await prisma.user.findUnique({ where: { email: email.toLowerCase() } }) : null; if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 }); const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } }); response.cookies.set("taskflow-session", await createSession(user.id), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 7, path: "/" }); return response; }
