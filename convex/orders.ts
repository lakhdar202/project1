import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
    args: {
        items: v.array(
            v.object({
                dishId: v.id("dishes"),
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
