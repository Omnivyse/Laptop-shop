import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Laptop from "@/models/Laptop";

export async function GET(request, context) {
  try {
    await connectToDatabase();
    const { id } = await context.params;
    const laptop = await Laptop.findById(id).lean();
    if (!laptop) {
      return NextResponse.json({ message: "Laptop not found" }, { status: 404 });
    }
    return NextResponse.json({ laptop });
  } catch (error) {
    console.error("Error fetching laptop", error);
    return NextResponse.json(
      { message: "Failed to fetch laptop" },
      { status: 500 }
    );
  }
}

export async function PUT(request, context) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const { id } = await context.params;
    const body = await request.json();
    const { name, brand, price, image, images, description, category, isPopular } = body;
    const updates = {};
    if (name != null) updates.name = name;
    if (brand != null) updates.brand = brand;
    if (price != null) updates.price = Number(price);
    if (category != null) updates.category = category;
    if (typeof isPopular === "boolean") updates.isPopular = isPopular;
    if (description != null) updates.description = String(description);
    if (Array.isArray(images)) {
      updates.images = images;
      updates.image = images.length > 0 ? images[0] : (image != null ? image : undefined);
    } else if (image != null) {
      updates.image = image;
      updates.images = [image];
    }
    const laptop = await Laptop.findByIdAndUpdate(id, updates, { new: true }).lean();
    if (!laptop) {
      return NextResponse.json({ message: "Laptop not found" }, { status: 404 });
    }
    return NextResponse.json({ laptop });
  } catch (error) {
    console.error("Error updating laptop", error);
    return NextResponse.json(
      { message: "Failed to update laptop" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const { id } = await context.params;
    const laptop = await Laptop.findByIdAndDelete(id);
    if (!laptop) {
      return NextResponse.json({ message: "Laptop not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Error deleting laptop", error);
    return NextResponse.json(
      { message: "Failed to delete laptop" },
      { status: 500 }
    );
  }
}
