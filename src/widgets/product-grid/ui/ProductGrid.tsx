import { ProductCard } from "@/entities/product";
import type { Product } from "@/entities/product";
import type { Theme } from "@/entities/theme";

type Props = { products: Product[]; theme: Theme };

export function ProductGrid({ products, theme }: Props) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} theme={theme} />
      ))}
    </div>
  );
}
