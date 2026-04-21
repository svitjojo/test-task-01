import type { Product } from "../model/types";
import type { Theme } from "@/entities/theme";
import { UrbanProductCard } from "./UrbanProductCard";
import { DarkProductCard } from "./DarkProductCard";

type Props = { product: Product; theme: Theme };

export function ProductCard({ product, theme }: Props) {
  if (theme.id === "dark-minimalizm")
    return <DarkProductCard product={product} />;

  return <UrbanProductCard product={product} />;
}
