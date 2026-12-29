
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "../components/button";
import type { Product } from "../lib/product";
import { addToCart } from "../services/cartService";

export default function ProductDetails({
  product,
}: {
  product: Product;
}) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // CONVERT PRICE FROM KOBO TO NAIRA
  const price = product.price / 100;

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(price);

  const isAvailable = product.stock > 0;

  // ADD PRODUCT TO CART
  async function handleAddToCart() {
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await addToCart(product.id, qty);

      setSuccess("Product successfully added to your cart!");

      // UPDATE HEADER CART COUNT
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to add product to cart. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="w-full bg-white font-sans flex justify-center py-8">
      <div className="w-[95%] max-w-6xl">

        {/* BACK LINK */}
        <Link
          href="/"
          className="text-sm text-gray-600 hover:text-orange-500 transition-colors"
        >
          ← Back to products
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">

          {/* PRODUCT IMAGE */}
          <div>
            <div className="w-full h-[350px] md:h-[480px] bg-gray-50 rounded-xl overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No image available
                </div>
              )}
            </div>
          </div>

          {/* PRODUCT INFORMATION */}
          <div>
            <p className="text-sm font-semibold text-orange-500 uppercase">
              {product.category?.name || "Gadget"}
            </p>

            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-black">
              {product.name}
            </h1>

            {/* PRICE */}
            <p className="mt-5 text-3xl font-bold text-orange-500">
              {formattedPrice}
            </p>

            {/* DESCRIPTION */}
            <p className="mt-5 text-gray-700 leading-7">
              {product.description}
            </p>

            {/* AVAILABILITY */}
            <div className="mt-5">
              <span
                className={`text-sm font-semibold ${
                  isAvailable ? "text-green-600" : "text-red-500"
                }`}
              >
                {isAvailable
                  ? `${product.stock} items available`
                  : "Out of Stock"}
              </span>
            </div>

            {/* QUANTITY */}
            <div className="mt-7">
              <p className="text-sm font-semibold text-black mb-3">
                Quantity
              </p>

              <div className="flex items-center w-fit border border-gray-300 rounded-lg overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1 || loading}
                  className="px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-40"
                  onClick={() => {
                    setQty((q) => Math.max(1, q - 1));
                    setSuccess("");
                    setError("");
                  }}
                >
                  −
                </button>

                <span className="w-12 text-center font-semibold text-black">
                  {qty}
                </span>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={qty >= product.stock || loading}
                  className="px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-40"
                  onClick={() => {
                    setQty((q) => Math.min(product.stock, q + 1));
                    setSuccess("");
                    setError("");
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* SUCCESS MESSAGE */}
            {success && (
              <p
                role="status"
                className="mt-4 text-sm text-green-600 bg-green-50 p-3 rounded-lg"
              >
                {success}
              </p>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p
                role="alert"
                className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg"
              >
                {error}
              </p>
            )}

            {/* ADD TO CART */}
            <Button
              variant="dark"
              className="mt-7 w-full md:w-auto md:px-12 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={!isAvailable || loading}
              onClick={handleAddToCart}
            >
              {loading
                ? "Adding to Cart..."
                : isAvailable
                  ? "Add to Cart"
                  : "Out of Stock"}
            </Button>

            {/* PRODUCT INFORMATION */}
            <div className="mt-9">
              <h2 className="text-lg font-bold text-black mb-3">
                Product Information
              </h2>

              <dl className="divide-y divide-gray-200 rounded-lg border border-gray-200">

                <div className="flex justify-between gap-4 p-4 text-sm">
                  <dt className="text-gray-600">Product Name</dt>
                  <dd className="font-semibold text-black text-right">
                    {product.name}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 p-4 text-sm">
                  <dt className="text-gray-600">Category</dt>
                  <dd className="font-semibold text-black text-right">
                    {product.category?.name || "N/A"}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 p-4 text-sm">
                  <dt className="text-gray-600">Stock</dt>
                  <dd className="font-semibold text-black text-right">
                    {product.stock}
                  </dd>
                </div>

              </dl>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
