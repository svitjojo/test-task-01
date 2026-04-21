import Image from "next/image";
import type { Product } from "../model/types";

type Props = { product: Product };

export function DarkProductCard({ product }: Props) {
  return (
    <article className="flex flex-col border border-border-themed overflow-hidden">
      <div className="product-card-img relative w-full bg-card-img-bg flex-shrink-0">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4"
        />
      </div>

      <div className="flex flex-col flex-1 pt-6 gap-1">
        <h3 className="title-themed font-medium text-sm text-themed-text leading-snug line-clamp-2">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 text-[0.8125rem] text-themed-text mt-auto">
          ${product.price} • {product.rating.toFixed(1)}
          {` (${product.reviews.length})`}
        </div>
      </div>
    </article>
  );
}
