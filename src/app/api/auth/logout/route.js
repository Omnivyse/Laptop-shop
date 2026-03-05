import { NextResponse } from "next/server";
import { destroySession, getCookieName } from "@/lib/auth";

export async function POST(request) {
  destroySession(request);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(getCookieName(), "", { path: "/", maxAge: 0 });
  return res;
}
