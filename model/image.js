import { Schema, model, models } from "mongoose";

const imagesSchema = new Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    public_id: {
      type: String,
      required: true,
    },
    format: {
      type: String,
      default: "",
    },
    bytes: {
      type: Number,
      default: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    alt: {
      type: String,
      default: "",
    },
  },
  { timestamps: true, versionKey: false }
);

const imageModel = models.images ?? model("images", imagesSchema);

export default imageModel;
