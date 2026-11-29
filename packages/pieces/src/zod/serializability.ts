import * as z from "zod/v4";

export const withSerializableJsonInput = <TSchema extends z.ZodType>(
  schema: TSchema,
  message = "Values must contain JSON-serializable data only.",
): z.ZodType<z.output<TSchema>> =>
  z.preprocess((value, context) => {
    if (!isSerializableJsonValue(value)) {
      context.addIssue({ code: "custom", message });
      return z.NEVER;
    }

    return value;
  }, schema);

export const isSerializableJsonValue = (
  value: unknown,
  ancestors: WeakSet<object> = new WeakSet(),
): boolean => {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return true;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (typeof value !== "object") {
    return false;
  }

  if (ancestors.has(value)) {
    return false;
  }

  ancestors.add(value);

  const isArray = Array.isArray(value);
  const prototype = Object.getPrototypeOf(value);

  if (
    (isArray && prototype !== Array.prototype) ||
    (!isArray && prototype !== Object.prototype && prototype !== null)
  ) {
    ancestors.delete(value);
    return false;
  }

  const keys = Reflect.ownKeys(value);
  if (
    keys.some(
      (key) =>
        typeof key !== "string" ||
        (isArray && key !== "length" && !/^(0|[1-9]\d*)$/.test(key)),
    )
  ) {
    ancestors.delete(value);
    return false;
  }

  if (isArray) {
    for (let index = 0; index < value.length; index += 1) {
      const descriptor = Object.getOwnPropertyDescriptor(value, String(index));
      if (
        !descriptor?.enumerable ||
        !("value" in descriptor) ||
        !isSerializableJsonValue(descriptor.value, ancestors)
      ) {
        ancestors.delete(value);
        return false;
      }
    }
  } else {
    for (const key of keys as string[]) {
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (
        !descriptor?.enumerable ||
        !("value" in descriptor) ||
        !isSerializableJsonValue(descriptor.value, ancestors)
      ) {
        ancestors.delete(value);
        return false;
      }
    }
  }

  ancestors.delete(value);
  return true;
};
