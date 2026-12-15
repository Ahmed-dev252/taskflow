import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "taskflow-development-secret");
export async function createSession(userId: string) { return new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret); }
export async function getSessionUserId() { const token = (await cookies()).get("taskflow-session")?.value; if (!token) return null; try { return (await jwtVerify(token, secret)).payload.userId as string; } catch { return null; } }
