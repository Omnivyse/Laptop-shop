import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Laptop from "@/models/Laptop";
import Category from "@/models/Category";
import Brand from "@/models/Brand";

const seedLaptops = [
  {
    name: "Dell XPS 13",
    brand: "Dell",
    price: 999,
    image: "/images/dell-xps-13.jpg",
    category: "Ultrabooks",
    isPopular: true,
  },
  {
    name: "MacBook Pro",
    brand: "Apple",
    price: 1299,
    image: "/images/macbook-pro.jpg",
    category: "Business Laptops",
    isPopular: true,
  },
  {
    name: "ASUS ROG Strix",
    brand: "ASUS",
    price: 1499,
    image: "/images/asus-rog-strix.jpg",
    category: "Gaming Laptops",
    isPopular: true,
  },
];

const seedCategories = ["Ultrabooks", "Gaming Laptops", "Business Laptops", "2-in-1 Laptops"];
const seedBrands = ["Dell", "Apple", "ASUS", "HP", "Lenovo"];

export async function POST() {
  try {
    await connectToDatabase();

    await Laptop.deleteMany({});
    await Laptop.insertMany(seedLaptops);

    const existingCategories = await Category.countDocuments();
    if (existingCategories === 0) {
      await Category.insertMany(seedCategories.map((name) => ({ name })));
    }
    const existingBrands = await Brand.countDocuments();
    if (existingBrands === 0) {
      await Brand.insertMany(seedBrands.map((name) => ({ name })));
    }

    return NextResponse.json({ message: "Database seeded successfully" });
  } catch (error) {
    console.error("Error seeding database", error);
    return NextResponse.json(
      { message: "Failed to seed database" },
      { status: 500 }
    );
  }
}

