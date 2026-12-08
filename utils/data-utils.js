function serializeValue(value) {
  if (value === null || value === undefined) return value;
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(serializeValue);

  if (typeof value === "object") {
    if (
      typeof value.toHexString === "function" ||
      value._bsontype === "ObjectId"
    ) {
      return value.toString();
    }

    const out = {};
    for (const [key, val] of Object.entries(value)) {
      out[key] = serializeValue(val);
    }
    return out;
  }

  return value;
}

export const serializeMongo = serializeValue;

export const replaceMongoIdInArray = (array) => {
  if (!Array.isArray(array)) return [];
  return array.map((item) => replaceMongoIdInObject(item));
};

export const replaceMongoIdInObject = (obj) => {
  if (!obj || typeof obj !== "object") return obj;
  const serialized = serializeValue(obj);
  const { _id, ...rest } = serialized;
  return {
    id: _id !== undefined ? String(_id) : serialized.id,
    ...rest,
  };
};
