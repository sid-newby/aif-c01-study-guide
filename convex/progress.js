import { internalMutation, internalQuery } from "./_generated/server";
import { v } from "convex/values";

const find = async (ctx, id) => {
  const known = ctx.db.normalizeId("people", id);
  return known && await ctx.db.get("people", known);
};

export const join = internalMutation({
  args: { name: v.string() },
  returns: v.object({ id: v.string(), name: v.string(), created: v.boolean() }),
  handler: async (ctx, { name }) => {
    const key = name.toLowerCase();
    const person = await ctx.db.query("people").withIndex("by_key", q => q.eq("key", key)).unique();
    if (person) return { id: person._id, name: person.name, created: false };
    return { id: await ctx.db.insert("people", { name, key }), name, created: true };
  }
});

export const load = internalQuery({
  args: { id: v.string() },
  returns: v.union(v.object({ state: v.union(v.string(), v.null()) }), v.null()),
  handler: async (ctx, { id }) => {
    const person = await find(ctx, id);
    return person && { state: person.state ?? null };
  }
});

export const save = internalMutation({
  args: { id: v.string(), state: v.string() },
  returns: v.boolean(),
  handler: async (ctx, { id, state }) => {
    const person = await find(ctx, id);
    if (!person) return false;
    await ctx.db.patch("people", person._id, { state });
    return true;
  }
});
