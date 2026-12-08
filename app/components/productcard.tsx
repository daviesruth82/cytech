
import Link from "next/link";
import { Button } from "./button";
import type { Product } from "../lib/product";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <article className="w-full max-w-[320px] sm:w-[35%] sm:max-w-none md:w-[23%] bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

      {/* Product Image */}
      <Link href={`/product/${product.id}`}>
        <div className="w-full h-[200px] bg-gray-50 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain p-3 transition-transform duration-300 hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4">

        {/* Category */}
        <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
          {product.category.replace("-", " ")}
        </p>

        {/* Product Name */}
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-[#111111] mt-2 hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
          {product.tagline}
        </p>

        {/* Price */}
        <p className="text-lg font-bold text-[#111111] mt-3">
          ${product.price.toLocaleString()}
        </p>

        {/* Add to Cart */}
        <Button
          variant="dark"
          className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white"
        >
          Add to Cart
        </Button>

      </div>
    </article>
  );
}
