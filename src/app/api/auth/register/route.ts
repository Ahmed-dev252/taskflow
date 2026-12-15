import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";
export async function POST(request: Request) {
  const { name, email, password } = await request.json();
  if (!name?.trim() || !email?.trim() || !password || password.length < 6) return NextResponse.json({ error: "Name, email and a 6+ character password are required" }, { status: 400 });
  if (await prisma.user.findUnique({ where: { email: email.toLowerCase() } })) return NextResponse.json({ error: "Email is already registered" }, { status: 409 });
  const user = await prisma.user.create({ data: { name: name.trim(), email: email.toLowerCase(), passwordHash: await bcrypt.hash(password, 10) } });
  const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } }, { status: 201 }); response.cookies.set("taskflow-session", await createSession(user.id), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 7, path: "/" }); return response;
}
