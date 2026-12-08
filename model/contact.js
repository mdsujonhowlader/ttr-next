import { Schema, model, models } from "mongoose";

const ContactSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true, versionKey: false }
);

const ContactModel = models.Contact ?? model("Contact", ContactSchema);
export default ContactModel;
