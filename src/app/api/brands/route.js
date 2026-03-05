import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Brand from "@/models/Brand";

export async function GET() {
  try {
    await connectToDatabase();
    const brands = await Brand.find().sort({ name: 1 }).lean();
    return NextResponse.json({ brands });
  } catch (error) {
    console.error("Error fetching brands", error);
    return NextResponse.json({ message: "Failed to fetch brands" }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const body = await request.json();
    const { name } = body || {};
    if (!name || !String(name).trim()) {
      return NextResponse.json({ message: "Name required" }, { status: 400 });
    }
    const brand = await Brand.create({ name: String(name).trim() });
    return NextResponse.json({ brand });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ message: "Brand already exists" }, { status: 400 });
    }
    console.error("Error creating brand", error);
    return NextResponse.json({ message: "Failed to create brand" }, { status: 500 });
  }
}
