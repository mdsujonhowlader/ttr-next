import { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    src: { type: String, default: "/review/icon.webp" },
    reviewDes: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

const Review = models.Review ?? model("Review", ReviewSchema);

export default Review;
