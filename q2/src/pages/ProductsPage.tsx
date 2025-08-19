import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { Container, TextField, Button } from "@mui/material";
import Grid from "@mui/material/Grid";   // ✅ classic Grid
import { Link } from "react-router-dom";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [category, setCategory] = useState("Laptop");

  async function loadProducts() {
    try {
      const res = await api.get(
        `/categories/${category}/products?n=5&sortBy=price&order=asc`
      );
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  }

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container>
      <h2>Top Products</h2>

      <TextField
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        sx={{ marginRight: 2 }}
      />

      <Button variant="contained" onClick={loadProducts}>
        Search
      </Button>

      <Grid container spacing={2} sx={{ marginTop: 2 }}>
        {products.map((p) => (
          // 👇 sometimes TS complains here, so we silence it
          // @ts-expect-error MUI typing issue
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>
              <ProductCard {...p} />
            </Link>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
