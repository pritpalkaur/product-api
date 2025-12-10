import express from "express";
import { getProducts, addProduct } from "../database.js";
import { logError } from "../utils/logger.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    logError(error);   // <-- log error to file
    res.status(500).json({ message: "Error fetching products" });
  }
});

// POST create product
router.post("/", async (req, res) => {
  try {
    const newProduct = await addProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    logError(error);   // <-- log error to file
    res.status(500).json({ message: "Error creating product" });
  }
});

export default router;
