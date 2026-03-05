import mongoose from "mongoose";

const LaptopSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    images: { type: [String], default: [] },
    description: { type: String, default: "" },
    category: { type: String, required: true },
    isPopular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Laptop || mongoose.model("Laptop", LaptopSchema);

