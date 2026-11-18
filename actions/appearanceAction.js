"use server";

import connectMongo from "@/lib/mongoose";
import AppearanceModel from "@/model/appearance";
import { replaceMongoIdInArray } from "@/utils/data-utils";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { unauthorized, failed } from "@/lib/action-result";

const ALLOWED_TYPES = new Set([
  "primaryColor",
  "secondaryColor",
  "accentColor",
  "bgColor",
  "headerLogo",
  "contactEmail",
  "contactPhone",
  "contactAddress",
]);

function toOperation(type, value) {
  if (typeof type !== "string" || !ALLOWED_TYPES.has(type)) return null;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 2000) return null;
  if (type.endsWith("Color") && !/^#[0-9a-fA-F]{6}$/.test(trimmed)) return null;

  return {
    updateOne: {
      filter: { type },
      update: { $set: { value: trimmed } },
      upsert: true,
    },
  };
}

export async function updateAppearance(data) {
  if (!(await isAdmin())) return unauthorized();

  let operations = [];

  if (data instanceof FormData) {
    const types = data.getAll("type[]");
    const values = data.getAll("value[]");
    if (types.length !== values.length) {
      return failed("Mismatched types and values.");
    }
    operations = types
      .map((type, index) => toOperation(type, values[index]))
      .filter(Boolean);
  } else if (data && typeof data === "object" && !Array.isArray(data)) {
    const operation = toOperation(data.type, data.value);
    if (operation) operations = [operation];
  }

  if (operations.length === 0) return failed("No valid data to update.");

  try {
    await connectMongo();
    const result = await AppearanceModel.bulkWrite(operations);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contacts");
    revalidatePath("/dashboard/settings");
    return {
      success: true,
      data: JSON.parse(JSON.stringify(result)),
    };
  } catch (err) {
    console.error("Failed to update/create appearance:", err);
    return failed("Failed to save appearance");
  }
}

export async function getAppearances() {
  try {
    await connectMongo();
    const appearances = await AppearanceModel.find().lean();
    return replaceMongoIdInArray(appearances);
  } catch (e) {
    console.error("Failed to load appearance:", e);
    return [];
  }
}
