import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import { insertProductSchema, insertCartItemSchema } from "@shared/schema";
import { initTelegramBot, sendWelcomeMessage, sendOrderNotification } from "./telegram";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only image files are allowed"));
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);
  initTelegramBot();

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.post("/api/auth/telegram", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { telegramId, telegramUsername } = req.body;

      if (!telegramId || !telegramUsername) {
        return res.status(400).json({ message: "Telegram ID and username required" });
      }

      const user = await storage.updateUserTelegram(userId, telegramId, telegramUsername);
      
      await sendWelcomeMessage(telegramId, user.firstName || user.email || "Guest");

      res.json(user);
    } catch (error) {
      console.error("Error linking Telegram:", error);
      res.status(500).json({ message: "Failed to link Telegram account" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/admin/products", isAuthenticated, isAdmin, upload.single("image"), async (req, res) => {
    try {
      let imageUrl = req.body.imageUrl || "";
      
      if (req.file) {
        imageUrl = `/uploads/${req.file.filename}`;
      }

      const productData = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        imageUrl,
        category: req.body.category,
        inStock: req.body.inStock === "true",
        featured: req.body.featured === "true",
      };

      const validated = insertProductSchema.parse(productData);
      const product = await storage.createProduct(validated);
      
      res.json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      res.status(400).json({ message: error.message || "Failed to create product" });
    }
  });

  app.patch("/api/admin/products/:id", isAuthenticated, isAdmin, upload.single("image"), async (req, res) => {
    try {
      const productData: any = {};
      
      if (req.body.name) productData.name = req.body.name;
      if (req.body.description) productData.description = req.body.description;
      if (req.body.price) productData.price = req.body.price;
      if (req.body.category) productData.category = req.body.category;
      if (req.body.inStock !== undefined) productData.inStock = req.body.inStock === "true";
      if (req.body.featured !== undefined) productData.featured = req.body.featured === "true";
      
      if (req.file) {
        productData.imageUrl = `/uploads/${req.file.filename}`;
      } else if (req.body.imageUrl) {
        productData.imageUrl = req.body.imageUrl;
      }

      const product = await storage.updateProduct(req.params.id, productData);
      res.json(product);
    } catch (error: any) {
      console.error("Error updating product:", error);
      res.status(400).json({ message: error.message || "Failed to update product" });
    }
  });

  app.delete("/api/admin/products/:id", isAuthenticated, isAdmin, async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  app.get("/api/cart", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const items = await storage.getCartItems(userId);
      res.json(items);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cartItemData = {
        userId,
        productId: req.body.productId,
        quantity: req.body.quantity || 1,
      };

      const validated = insertCartItemSchema.parse(cartItemData);
      const item = await storage.addToCart(validated);
      
      res.json(item);
    } catch (error: any) {
      console.error("Error adding to cart:", error);
      res.status(400).json({ message: error.message || "Failed to add to cart" });
    }
  });

  app.patch("/api/cart/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { quantity } = req.body;
      
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: "Invalid quantity" });
      }

      const item = await storage.updateCartItemQuantity(req.params.id, quantity);
      res.json(item);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.removeFromCart(req.params.id);
      res.json({ message: "Item removed from cart" });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ message: "Failed to remove from cart" });
    }
  });

  app.post("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { deliveryAddress, phoneNumber, notes } = req.body;

      const cartItems = await storage.getCartItems(userId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      const totalAmount = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
        0
      );

      const order = await storage.createOrder(
        {
          userId,
          totalAmount: totalAmount.toString(),
          status: "pending",
          deliveryAddress,
          phoneNumber,
          notes,
        },
        cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
          productName: item.product.name,
        }))
      );

      await storage.clearCart(userId);

      const user = await storage.getUser(userId);
      if (user?.telegramId) {
        await sendOrderNotification(
          user.telegramId,
          order.id,
          order.totalAmount,
          cartItems.length
        );
      }

      res.json(order);
    } catch (error: any) {
      console.error("Error creating order:", error);
      res.status(400).json({ message: error.message || "Failed to create order" });
    }
  });

  app.get("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getOrdersByUser(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
