import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";
export async function GET() { const userId = await getSessionUserId(); if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); return NextResponse.json(await prisma.task.findMany({ where: { userId }, orderBy: { createdAt: "desc" } })); }
export async function POST(request: Request) { const userId = await getSessionUserId(); if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); const body = await request.json(); if (!body.title?.trim()) return NextResponse.json({ error: "Title is required" }, { status: 400 }); const task = await prisma.task.create({ data: { title: body.title.trim(), description: body.description || "", status: body.status || "todo", tag: body.tag || "Planning", due: body.due || "New", userId } }); return NextResponse.json(task, { status: 201 }); }
