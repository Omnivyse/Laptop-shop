import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Brand from "@/models/Brand";

export async function DELETE(request, context) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const { id } = await context.params;
    const brand = await Brand.findByIdAndDelete(id);
    if (!brand) return NextResponse.json({ message: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Error deleting brand", error);
    return NextResponse.json({ message: "Failed to delete" }, { status: 500 });
  }
}
