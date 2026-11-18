import { Schema, model, models } from "mongoose";

const SessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    // SHA-256 hash of the random session id; the raw id only lives in the cookie.
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
  },
  { collection: "sessions", versionKey: false }
);

SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default models.Session ?? model("Session", SessionSchema);
