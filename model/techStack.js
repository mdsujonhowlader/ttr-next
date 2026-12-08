import { Schema, model, models } from "mongoose";

const TechStackSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Frontend", "Backend", "Data & Cloud"],
      default: "Frontend",
    },
    lightLogo: { type: String, required: true, trim: true },
    darkLogo: { type: String, default: "", trim: true },
    invertDark: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false }
);

const TechStack = models.TechStack ?? model("TechStack", TechStackSchema);

export default TechStack;
