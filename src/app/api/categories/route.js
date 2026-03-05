import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Category from "@/models/Category";

export async function GET() {
  try {
    await connectToDatabase();
    const categories = await Category.find().sort({ name: 1 }).lean();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Error fetching categories", error);
    return NextResponse.json({ message: "Failed to fetch categories" }, { status: 500 });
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
    const category = await Category.create({ name: String(name).trim() });
    return NextResponse.json({ category });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ message: "Category already exists" }, { status: 400 });
    }
    console.error("Error creating category", error);
    return NextResponse.json({ message: "Failed to create category" }, { status: 500 });
  }
}
