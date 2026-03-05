import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";

export async function GET(request) {
  const ok = isAuthenticated(request);
  return NextResponse.json({ ok });
}
