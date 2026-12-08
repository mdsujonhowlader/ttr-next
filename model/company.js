import { Schema, model, models } from "mongoose";

const companySchema = new Schema(
  {
    name: {
      type: String,
      default: "Partner",
      trim: true,
    },
    logo: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      default: "",
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true, versionKey: false }
);

const companyModel = models.companies ?? model("companies", companySchema);

export default companyModel;
