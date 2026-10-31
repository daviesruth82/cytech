import Link from "next/link";
import { Button } from "./button";

import { Product } from "../lib/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="w-full max-w-[320px] sm:w-[35%] sm:max-w-none md:w-[20%] bg-gray-300 transition-transform duration-300 hover:scale-105 rounded-lg shadow-lg p-2">
      <article className="w-full min-h-[300px] bg-white rounded-lg shadow-lg overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-[170px] object-cover rounded-t-lg"
          />
        </Link>

        <div className="p-3">
          <Link href={`/product/${product.id}`}>
            <h3 className="text-lg font-semibold text-black hover:underline">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 mt-1">{product.tagline}</p>
          <p className="text-base font-bold text-black mt-2">
            ${product.price.toLocaleString()}
          </p>

          <Button variant="dark" className="mt-3 w-full">
            Add to Cart
          </Button>
        </div>
      </article>
    </div>
  );
}
