import { mutation } from "./_generated/server";
// import { v } from "convex/values";

export const seed = mutation({
    args: {},
    handler: async (ctx) => {
        // Check if data already exists to avoid duplicates
        const existingCategories = await ctx.db.query("categories").collect();
        if (existingCategories.length > 0) {
            console.log("Categories already exist. Skipping seed.");
            return "Already seeded";
        }

        // Create Categories
        const burgersId = await ctx.db.insert("categories", { name: "Burgers" });
        const tacosId = await ctx.db.insert("categories", { name: "Tacos" });
        const pizzasId = await ctx.db.insert("categories", { name: "Pizzas" });

        // Create Dishes
        // Burgers with random descriptions and prices
        await ctx.db.insert("dishes", {
            name: "Classic Cheeseburger",
            description: "Boeuf grillé, cheddar fondant, cornichons, oignons, ketchup, moutarde.",
            price: 850, // 8.50€
            categoryId: burgersId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
        });

        await ctx.db.insert("dishes", {
            name: "Double Bacon Burger",
            description: "Double steak, bacon croustillant, sauce barbecue fumée.",
            price: 1100, // 11.00€
            categoryId: burgersId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80",
        });

        // Tacos
        await ctx.db.insert("dishes", {
            name: "Tacos 2 Viandes",
            description: "Choisissez vos viandes : Cordon bleu, Nuggets, tenders, poulet mariné...",
            price: 950, // 9.50€
            categoryId: tacosId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=500&q=80",
        });

        await ctx.db.insert("dishes", {
            name: "Tacos XL (3 Viandes)",
            description: "Pour les grandes faims. Sauce fromagère incluse.",
            price: 1250, // 12.50€
            categoryId: tacosId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=500&q=80",
        });

        // Pizzas
        await ctx.db.insert("dishes", {
            name: "Margherita",
            description: "Sauce tomate, mozzarella di bufala, basilic frais.",
            price: 900, // 9.00€
            categoryId: pizzasId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80",
        });

        await ctx.db.insert("dishes", {
            name: "Reine",
            description: "Sauce tomate, mozzarella, jambon, champignons.",
            price: 1050, // 10.50€
            categoryId: pizzasId,
            available: true,
            imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
        });

        console.log("Database seeded successfully!");
        return "Seeded successfully";
    },
});
