import { PRODUCTS_LIMIT } from "@/shared/config/constants";
import type { Product } from "@/entities/product";

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(
    `https://dummyjson.com/products?limit=${PRODUCTS_LIMIT}`
  );
  const data = await res.json();
  return data.products;
};
