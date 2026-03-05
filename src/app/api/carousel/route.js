import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import Carousel from "@/models/Carousel";

export async function GET() {
  try {
    await connectToDatabase();
    let doc = await Carousel.findOne().lean();
    if (!doc) {
      await Carousel.create({ slides: ["/Cover.png"] });
      doc = await Carousel.findOne().lean();
    }
    return NextResponse.json({ slides: doc?.slides || ["/Cover.png"] });
  } catch (error) {
    console.error("Error fetching carousel", error);
    return NextResponse.json({ slides: ["/Cover.png"] });
  }
}

export async function PUT(request) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  try {
    await connectToDatabase();
    const body = await request.json();
    const slides = Array.isArray(body.slides) ? body.slides.filter((s) => typeof s === "string" && s.trim()) : [];
    let doc = await Carousel.findOne();
    if (!doc) {
      doc = await Carousel.create({ slides });
    } else {
      doc.slides = slides;
      await doc.save();
    }
    return NextResponse.json({ slides: doc.slides });
  } catch (error) {
    console.error("Error updating carousel", error);
    return NextResponse.json({ message: "Failed to update carousel" }, { status: 500 });
  }
}
