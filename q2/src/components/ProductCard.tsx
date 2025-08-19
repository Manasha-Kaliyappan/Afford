import { Card, CardContent, Typography } from "@mui/material";

interface ProductProps {
  id: string;
  productName: string;
  price: number;
  rating: number;
  discount: number;
  availability: string;
  company: string;
  category: string;
}

export default function ProductCard(props: ProductProps) {
  return (
    <Card sx={{ margin: 2, padding: 2 }}>
      <CardContent>
        <Typography variant="h6">{props.productName}</Typography>
        <Typography>Company: {props.company}</Typography>
        <Typography>Price: ₹{props.price}</Typography>
        <Typography>Rating: ⭐ {props.rating}</Typography>
        <Typography>Discount: {props.discount}%</Typography>
        <Typography>Availability: {props.availability}</Typography>
      </CardContent>
    </Card>
  );
}
