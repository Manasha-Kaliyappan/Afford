import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { Container, Typography } from "@mui/material";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    async function fetchProduct() {
      const res = await api.get(`/categories/Laptop/products/${id}`);
      setProduct(res.data);
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <Container>
      <Typography variant="h4">{product.productName}</Typography>
      <Typography>Company: {product.company}</Typography>
      <Typography>Category: {product.category}</Typography>
      <Typography>Price: ₹{product.price}</Typography>
      <Typography>Rating: ⭐ {product.rating}</Typography>
      <Typography>Discount: {product.discount}%</Typography>
      <Typography>Availability: {product.availability}</Typography>
    </Container>
  );
}
