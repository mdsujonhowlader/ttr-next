import { Schema, model, models } from "mongoose";

const FaqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

const Faq = models.Faq ?? model("Faq", FaqSchema);

export default Faq;
