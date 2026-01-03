import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/auth";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // Stored in INR cents/paisa usually, or just raw INR for simplicity in this demo. Let's assume raw INR for MVP.
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  sustainabilityBadge: text("sustainability_badge").default("Eco-Friendly"), // e.g., "Plastic Free", "Organic"
  isFeatured: boolean("is_featured").default(false),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
  // For MVP, we'll just link to a session or simplified user ID if auth isn't fully active yet, 
  // but let's assume a simple cart for now.
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({ id: true });
export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
