
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../components/button";
import type { Product } from "../lib/product";

export default function ProductDetails({
  product,
}: {
  product: Product;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  return (
    <main className="w-full bg-white font-sans flex justify-center py-8">
      <div className="w-[95%] max-w-6xl">

        {/* Back link */}
        <Link
          href="/"
          className="text-sm text-gray-600 hover:text-orange-500 transition-colors"
        >
          ← Back to products
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">

          {/* Product Gallery */}
          <div>
            <div className="w-full h-[350px] md:h-[480px] bg-gray-50 rounded-xl overflow-hidden">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-contain p-4"
              />
            </div>

            {/* Image thumbnails */}
            <div className="mt-4 flex gap-3 flex-wrap">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View product image ${i + 1}`}
                  aria-pressed={i === activeImage}
                  className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                    i === activeImage
                      ? "border-orange-500"
                      : "border-gray-200 hover:border-orange-300"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-contain p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-black">
              {product.name}
            </h1>

            <p className="mt-2 text-gray-600">
              {product.tagline}
            </p>

            {/* Price */}
            <p className="mt-5 text-3xl font-bold text-orange-500">
              ${product.price.toLocaleString()}
            </p>

            {/* Description */}
            <p className="mt-5 text-gray-700 leading-7">
              {product.description}
            </p>

            {/* Colour Selection */}
            <div className="mt-7">
              <p className="text-sm font-semibold text-black">
                Select Colour
              </p>

              <div className="mt-3 flex gap-4">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    aria-label={`Select colour ${c}`}
                    aria-pressed={color === c}
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    className={`h-9 w-9 rounded-full border border-gray-300 transition-all ${
                      color === c
                        ? "ring-2 ring-orange-500 ring-offset-2"
                        : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="text-sm font-semibold text-black mb-3">
                Quantity
              </p>

              <div className="flex items-center w-fit border border-gray-300 rounded-lg overflow-hidden">
                <button
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  className="px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-40"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>

                <span className="w-12 text-center font-semibold text-black">
                  {qty}
                </span>

                <button
                  aria-label="Increase quantity"
                  className="px-4 py-2 text-black hover:bg-gray-100"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              variant="dark"
              className="mt-7 w-full md:w-auto md:px-12"
              onClick={() =>
                console.log({
                  id: product.id,
                  name: product.name,
                  color,
                  qty,
                  price: product.price,
                })
              }
            >
              Add to Cart
            </Button>

            {/* Product Specifications */}
            <div className="mt-9">
              <h2 className="text-lg font-bold text-black mb-3">
                Product Specifications
              </h2>

              <dl className="divide-y divide-gray-200 rounded-lg border border-gray-200">
                {product.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex justify-between gap-4 p-4 text-sm"
                  >
                    <dt className="text-gray-600">{s.label}</dt>
                    <dd className="font-semibold text-black text-right">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
