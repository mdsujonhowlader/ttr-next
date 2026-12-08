import { Schema, model, models } from "mongoose";

const ProductItemSchema = new Schema({
  contentName: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  src: { type: String, default: "" },
  tags: { type: [String], default: [] },
});

const ProductCategorySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 },
    contents: { type: [ProductItemSchema], default: [] },
  },
  { timestamps: true, versionKey: false }
);

const ProductCategory =
  models.ProductCategory ?? model("ProductCategory", ProductCategorySchema);

export default ProductCategory;
