import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { createSession, getCookieName } from "@/lib/auth";

const DEFAULT_PASSWORD = "Bolor0502";

async function ensureAdminExists() {
  let admin = await Admin.findOne().lean();
  if (!admin) {
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);
    await Admin.create({ hashedPassword });
    admin = await Admin.findOne().lean();
  }
  return admin;
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const admin = await ensureAdminExists();
    if (!admin) {
      return NextResponse.json({ ok: false, message: "Admin not found" }, { status: 500 });
    }

    const body = await request.json();
    const { password } = body || {};
    if (!password) {
      return NextResponse.json({ ok: false, message: "Password required" }, { status: 400 });
    }

    const valid = await bcrypt.compare(password, admin.hashedPassword);
    if (!valid) {
      return NextResponse.json({ ok: false, message: "Invalid password" }, { status: 401 });
    }

    const token = createSession();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(getCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("Login error", error);
    return NextResponse.json({ ok: false, message: "Login failed" }, { status: 500 });
  }
}
