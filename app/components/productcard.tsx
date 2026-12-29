import Image from "next/image";
import Link from "next/link";

import type { Product } from "../lib/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const price = product.price / 100;

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(price);

  const isAvailable = product.stock > 0;

  return (
    <div className="w-full sm:w-[48%] lg:w-[23%] bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">

      {/* PRODUCT IMAGE */}
      <Link
        href={`/product/${product.id}`}
        className="block relative w-full h-[220px] bg-gray-100"
      >
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 23vw"
            className="object-contain p-3"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image available
          </div>
        )}
      </Link>

      {/* PRODUCT DETAILS */}
      <div className="p-4">

        {/* CATEGORY */}
        <p className="text-orange-500 text-xs font-semibold uppercase mb-2">
          {product.category?.name || "Gadget"}
        </p>

        {/* PRODUCT NAME */}
        <Link href={`/product/${product.id}`}>
          <h3 className="text-base font-bold text-gray-900 hover:text-orange-500 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* PRICE AND STOCK */}
        <div className="mt-4 flex justify-between items-center gap-2">
          <p className="text-lg font-bold text-gray-900">
            {formattedPrice}
          </p>

          <span
            className={`text-xs font-medium ${
              isAvailable ? "text-green-600" : "text-red-500"
            }`}
          >
            {isAvailable ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* VIEW PRODUCT */}
        <Link
          href={`/product/${product.id}`}
          className="mt-4 block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition-colors"
        >
          View Product
        </Link>

      </div>
    </div>
  );
}