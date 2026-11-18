import { isValidObjectId } from "mongoose";

export function isValidId(id) {
  return typeof id === "string" && isValidObjectId(id);
}
