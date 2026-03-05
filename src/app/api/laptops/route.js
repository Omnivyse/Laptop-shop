import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Laptop from "@/models/Laptop";

export async function GET() {
  try {
    await connectToDatabase();
    const laptops = await Laptop.find().lean();
    return NextResponse.json({ laptops });
  } catch (error) {
    console.error("Error fetching laptops", error);
    return NextResponse.json(
      { message: "Failed to fetch laptops" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const body = await request.json();
    const { name, brand, price, image, images, description, category, isPopular } = body;
    const imageList = Array.isArray(images) && images.length > 0 ? images : (image ? [image] : []);
    const primaryImage = imageList[0] || image;
    if (!name || !brand || price == null || !category) {
      return NextResponse.json(
        { message: "Missing required fields: name, brand, price, category" },
        { status: 400 }
      );
    }
    if (!primaryImage) {
      return NextResponse.json(
        { message: "At least one image is required" },
        { status: 400 }
      );
    }
    const laptop = await Laptop.create({
      name,
      brand,
      price: Number(price),
      image: primaryImage,
      images: imageList,
      description: description != null ? String(description) : "",
      category,
      isPopular: Boolean(isPopular),
    });
    return NextResponse.json({ laptop });
  } catch (error) {
    console.error("Error creating laptop", error);
    return NextResponse.json(
      { message: "Failed to create laptop" },
      { status: 500 }
    );
  }
}

