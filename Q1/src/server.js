import express from "express";
import cors from "cors";
import { getProducts, getProductById } from "./fetcher.js";

const app = express();
app.use(cors());
app.use(express.json());

// All products API
app.get("/categories/:category/products", async (req, res) => {
  const { category } = req.params;
  const { n = 5, page = 1, sortBy, order } = req.query;
  try {
    const products = await getProducts(category, n, page, sortBy, order);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Single product API
app.get("/categories/:category/products/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(404).json({ error: "Product not found" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));

