import Image from "next/image";
import { StarIcon } from "@/shared/icons/star/StarIcon";
import { CartIcon } from "@/shared/icons/cart/CartIcon";
import type { Product } from "../model/types";

type Props = { product: Product };

export function UrbanProductCard({ product }: Props) {
  const discounted = +(
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <article className="flex flex-col bg-surface border-4 border-border-themed overflow-hidden shadow-[var(--card-shadow)]">
      <div className="product-card-img relative w-full bg-card-img-bg flex-shrink-0">
        <Image
          src={product.thumbnail}
          alt={product.title}
          loading="eager"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4"
        />
      </div>

      <div className="flex flex-col flex-1 p-6 gap-2 border-t-4 border-border-themed">
        <h3 className="flex items-start justify-between title-themed text-2xl font-black text-themed-text leading-snug line-clamp-2 tracking-tighter pb-2">
          {product.title}
          <div className="flex items-center gap-1 border-2 border-border-themed py-0.5 px-2 text-[1rem] text-themed-text font-bold bg-badge-bg">
            <StarIcon className="flex-shrink-0" />
            {product.rating.toFixed(1)}
          </div>
        </h3>

        <p className="text-sm text-desc-text line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto flex items-center gap-4 justify-between">
          <span className="text-2xl font-black text-price">${discounted}</span>
          <button className="w-max py-3 px-4 bg-primary hover:bg-primary-hover text-btn-text text-sm font-black transition-colors flex items-center justify-center gap-2 border-2 border-border-themed hover:cursor-pointer shadow-[var(--card-shadow)]">
            ADD TO CART
            <CartIcon className="flex-shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}
