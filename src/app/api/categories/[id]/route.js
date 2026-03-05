import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Category from "@/models/Category";

export async function DELETE(request, context) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const { id } = await context.params;
    const category = await Category.findByIdAndDelete(id);
    if (!category) return NextResponse.json({ message: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Error deleting category", error);
    return NextResponse.json({ message: "Failed to delete" }, { status: 500 });
  }
}
