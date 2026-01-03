import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);
  
  // Product Routes
  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  // Cart Routes
  app.get(api.cart.list.path, async (req, res) => {
    const items = await storage.getCartItems();
    res.json(items);
  });

  app.post(api.cart.add.path, async (req, res) => {
    try {
      const input = api.cart.add.input.parse(req.body);
      const item = await storage.addToCart(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.cart.remove.path, async (req, res) => {
    await storage.removeFromCart(Number(req.params.id));
    res.status(204).send();
  });

  // Seed Data function
  async function seed() {
    const existing = await storage.getProducts();
    if (existing.length === 0) {
      console.log("Seeding database...");
      await storage.createProduct({
        name: "Bamboo Toothbrush Set",
        description: "100% Biodegradable charcoal infused bamboo toothbrushes.",
        price: 299,
        category: "Personal Care",
        imageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb6dcaf?auto=format&fit=crop&q=80&w=1000",
        sustainabilityBadge: "Plastic Free",
        isFeatured: true
      });
      await storage.createProduct({
        name: "Organic Cotton Tote",
        description: "Reusable, durable, and ethically made cotton tote bag.",
        price: 499,
        category: "Fashion",
        imageUrl: "https://images.unsplash.com/photo-1597484662317-9bd7bdda2907?auto=format&fit=crop&q=80&w=1000",
        sustainabilityBadge: "Organic",
        isFeatured: true
      });
      await storage.createProduct({
        name: "Upcycled Denim Jacket",
        description: "Vintage style jacket made from reclaimed denim waste.",
        price: 2499,
        category: "Fashion",
        imageUrl: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?auto=format&fit=crop&q=80&w=1000",
        sustainabilityBadge: "Upcycled",
        isFeatured: true
      });
      await storage.createProduct({
        name: "Natural Soy Wax Candle",
        description: "Hand-poured soy wax candle with essential oils.",
        price: 899,
        category: "Home",
        imageUrl: "https://images.unsplash.com/photo-1602825266977-160b564344c9?auto=format&fit=crop&q=80&w=1000",
        sustainabilityBadge: "Vegan",
        isFeatured: false
      });
    }
  }
  
  // Run seed
  seed();

  return httpServer;
}
