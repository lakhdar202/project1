import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    categories: defineTable({
        name: v.string(), // e.g., "Burgers", "Tacos"
    }),
    dishes: defineTable({
        name: v.string(),
        description: v.optional(v.string()), // Optional description
        price: v.number(), // Price in cents
        categoryId: v.id("categories"),
        imageUrl: v.optional(v.string()),
        available: v.boolean(),
    }),
    orders: defineTable({
        items: v.array(
            v.object({
                dishId: v.id("dishes"),
                name: v.optional(v.string()),
                quantity: v.number(),
                options: v.array(v.string()),
            })
        ),
        totalPrice: v.number(),
        status: v.union(
            v.literal("pending"),
            v.literal("preparing"),
            v.literal("ready"),
            v.literal("completed"),
            v.literal("cancelled")
        ),
        createdAt: v.number(), // Timestamp
    }),
});
