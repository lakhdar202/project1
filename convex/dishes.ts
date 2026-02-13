import { query } from "./_generated/server";
// import { v } from "convex/values";

export const get = query({
    args: {},
    handler: async (ctx) => {
        const dishes = await ctx.db.query("dishes").collect();
        const categories = await ctx.db.query("categories").collect();

        // Create a map of categoryId to category name
        const categoryMap = new Map(categories.map(c => [c._id, c.name]));

        return dishes.map(dish => ({
            ...dish,
            category: categoryMap.get(dish.categoryId) || "Unknown",
        }));
    },
});
