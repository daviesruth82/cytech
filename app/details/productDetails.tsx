"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../components/button";
import type { Product } from "../lib/product";

export default function ProductDetails({ product }: { product: Product }) {
  console.log("this is product", product);
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  return (
    <main className="w-full bg-white font-sans flex justify-center py-8">
      <div className="w-[95%] max-w-6xl">
        <Link href="/" className="text-sm text-gray-600 hover:underline">
          ← Back to products
        </Link>

        <div className="mt-4 grid gap-8 md:grid-cols-2">
          {/* Gallery */}
          <div>
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-[320px] md:h-[440px] object-cover rounded-lg shadow-lg"
            />
            <div className="mt-3 flex gap-2">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 overflow-hidden rounded-md border-2 ${
                    i === activeImage ? "border-black" : "border-transparent"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="text-3xl font-bold text-black">{product.name}</h1>
            <p className="mt-1 text-gray-600">{product.tagline}</p>
            <p className="mt-4 text-2xl font-semibold text-black">
              ${product.price.toLocaleString()}
            </p>
            <p className="mt-4 text-gray-700">{product.description}</p>

            {/* Colors */}
            <div className="mt-6">
              <p className="text-sm font-medium text-black">Color</p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    aria-label={`Color ${c}`}
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    className={`h-8 w-8 rounded-full border ${
                      color === c ? "ring-2 ring-offset-2 ring-black" : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center gap-3">
              <p className="text-sm font-medium text-black">Quantity</p>
              <div className="flex items-center rounded-md border">
                <button
                  className="px-3 py-1 text-black"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="w-8 text-center text-black">{qty}</span>
                <button
                  className="px-3 py-1 text-black"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <Button
              variant="dark"
              className="mt-6 w-full md:w-auto md:px-10"
              onClick={() => console.log({ id: product.id, color, qty })}
            >
              Add to Cart
            </Button>

            {/* Specs */}
            <dl className="mt-8 divide-y rounded-lg border">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between p-3 text-sm">
                  <dt className="text-gray-600">{s.label}</dt>
                  <dd className="font-medium text-black">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
