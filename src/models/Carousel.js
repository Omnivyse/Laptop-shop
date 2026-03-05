import mongoose from "mongoose";

const CarouselSchema = new mongoose.Schema(
  { slides: { type: [String], default: [] } },
  { timestamps: true }
);

export default mongoose.models.Carousel || mongoose.model("Carousel", CarouselSchema);
