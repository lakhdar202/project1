import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Orders mutations and queries

export const create = mutation({
    args: {
        items: v.array(
            v.object({
                dishId: v.id("dishes"),
                name: v.string(),
                quantity: v.number(),
                options: v.array(v.string()),
            })
        ),
        totalPrice: v.number(),
    },
    handler: async (ctx, args) => {
        const orderId = await ctx.db.insert("orders", {
            items: args.items,
            totalPrice: args.totalPrice,
            status: "pending",
            createdAt: Date.now(),
        });
        return orderId;
    },
});

export const getPending = query({
    handler: async (ctx) => {
        return await ctx.db
            .query("orders")
            .filter((q) => q.eq(q.field("status"), "pending"))
            .collect();
    },
});

export const markAsReady = mutation({
    args: { orderId: v.id("orders") },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.orderId, { status: "ready" });
    },
});
