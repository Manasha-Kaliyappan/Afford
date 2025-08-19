import axios from "axios";
import { config } from "./config.js";
import { getAuthToken } from "./auth.js";
import { generateId } from "./util.js";

let productStore = {};
/*
export async function getProducts(category, n, page, sortBy, order) {
  const token = await getAuthToken();
  const companies = ["AMZ", "FLP", "SNP", "MYN", "AZO"];

  let results = [];

  for (const comp of companies) {
    const res = await axios.get(
      `${config.baseUrl}/companies/${comp}/categories/${category}/products`,
      {
        params: { top: n, minPrice: 1, maxPrice: 100000 },
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    res.data.forEach((p) => {
      const id = generateId(p.productName, comp);
      productStore[id] = { ...p, id, company: comp, category };
      results.push(productStore[id]);
    });
  }

  // sort if needed
  if (sortBy) {
    results.sort((a, b) =>
      order === "desc" ? b[sortBy] - a[sortBy] : a[sortBy] - b[sortBy]
    );
  }

  // pagination
  const start = (page - 1) * n;
  return results.slice(start, start + Number(n));
}

export function getProductById(id) {
  return productStore[id];
}*/
export async function getProducts(category, n, page, sortBy, order) {
  const dummy = [
    {
      id: "1",
      productName: "Laptop 1",
      price: 25000,
      rating: 4.5,
      discount: 20,
      availability: "yes",
      company: "AMZ",
      category: category
    },
    {
      id: "2",
      productName: "Laptop 2",
      price: 30000,
      rating: 4.3,
      discount: 15,
      availability: "out-of-stock",
      company: "FLP",
      category: category
    }
  ];
  return dummy.slice(0, n);
}

export function getProductById(id) {
  return { id, productName: "Mock Product", price: 20000, rating: 4.0, discount: 10, availability: "yes", company: "AMZ", category: "Laptop" };
}



