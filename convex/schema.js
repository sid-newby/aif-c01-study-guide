import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  people: defineTable({ name: v.string(), key: v.string(), state: v.optional(v.string()) }).index("by_key", ["key"])
});
