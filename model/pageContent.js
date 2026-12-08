import { Schema, model, models } from "mongoose";

const PageContentSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: ["home", "about", "digitalMarketing"],
    },
    data: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true, versionKey: false }
);

const PageContent =
  models.PageContent ?? model("PageContent", PageContentSchema);

export default PageContent;
