
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  type Cart,
} from "../services/cartService";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyItem, setBusyItem] = useState<string | null>(null);
  const [error, setError] = useState("");

  // FORMAT PRICE FROM KOBO TO NAIRA
  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(price / 100);
  }

  // FETCH CART
  useEffect(() => {
    async function fetchCart() {
      try {
        setLoading(true);
        setError("");

        const data = await getCart();
        setCart(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load your cart."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCart();
  }, []);

  // UPDATE PRODUCT QUANTITY
  async function handleQuantityChange(
    productId: string,
    currentQuantity: number,
    change: number,
    stock: number
  ) {
    const newQuantity = currentQuantity + change;

    if (newQuantity < 1 || newQuantity > stock) {
      return;
    }

    try {
      setBusyItem(productId);
      setError("");

      const updatedItem = await updateCartItem(
        productId,
        newQuantity
      );

      setCart((currentCart) => {
        if (!currentCart) return currentCart;

        return {
          ...currentCart,
          items: currentCart.items.map((item) =>
            item.productId === productId
              ? updatedItem
              : item
          ),
        };
      });

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update product quantity."
      );
    } finally {
      setBusyItem(null);
    }
  }

  // REMOVE PRODUCT FROM CART
  async function handleRemoveItem(productId: string) {
    try {
      setBusyItem(productId);
      setError("");

      await removeCartItem(productId);

      setCart((currentCart) => {
        if (!currentCart) return currentCart;

        return {
          ...currentCart,
          items: currentCart.items.filter(
            (item) => item.productId !== productId
          ),
        };
      });

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to remove product from cart."
      );
    } finally {
      setBusyItem(null);
    }
  }

  // CALCULATE CART TOTAL
  const cartTotal =
    cart?.items.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    ) || 0;

  // TOTAL NUMBER OF PRODUCTS
  const totalItems =
    cart?.items.reduce(
      (total, item) => total + item.quantity,
      0
    ) || 0;

  // LOADING STATE
  if (loading) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-white">
        <p className="text-gray-600 text-lg">
          Loading your cart...
        </p>
      </main>
    );
  }

  // ERROR STATE
  if (error && !cart) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4">
        <p className="text-red-500 text-center mb-5">
          {error}
        </p>

        <Link
          href="/login"
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition-colors"
        >
          Log In
        </Link>
      </main>
    );
  }

  // EMPTY CART
  if (!cart || cart.items.length === 0) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4 text-center">
        <div className="text-6xl mb-5">🛒</div>

        <h1 className="text-2xl font-bold text-black">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          You haven't added any products to your cart yet.
        </p>

        <Link
          href="/"
          className="mt-7 bg-black text-white px-8 py-3 rounded-lg hover:bg-orange-500 transition-colors"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* PAGE HEADING */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            You have {totalItems}{" "}
            {totalItems === 1 ? "item" : "items"} in your cart.
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p
            role="alert"
            className="mb-5 bg-red-50 text-red-600 p-3 rounded-lg text-sm"
          >
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CART ITEMS */}
          <div className="lg:col-span-2 space-y-5">

            {cart.items.map((item) => {
              const isBusy = busyItem === item.productId;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col sm:flex-row gap-5"
                >
                  {/* PRODUCT IMAGE */}
                  <div className="w-full sm:w-36 h-36 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-contain p-2"
                      />
                    ) : (
                      <span className="text-gray-400 text-sm">
                        No image
                      </span>
                    )}
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="flex-1">

                    <h2 className="text-lg font-bold text-black">
                      {item.product.name}
                    </h2>

                    <p className="text-orange-500 font-semibold mt-2">
                      {formatPrice(item.product.price)}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {item.product.stock} available
                    </p>

                    {/* QUANTITY AND REMOVE */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">

                        <button
                          type="button"
                          disabled={item.quantity <= 1 || isBusy}
                          onClick={() =>
                            handleQuantityChange(
                              item.productId,
                              item.quantity,
                              -1,
                              item.product.stock
                            )
                          }
                          className="px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span className="w-10 text-center text-black font-semibold">
                          {isBusy ? "..." : item.quantity}
                        </span>

                        <button
                          type="button"
                          disabled={
                            item.quantity >= item.product.stock ||
                            isBusy
                          }
                          onClick={() =>
                            handleQuantityChange(
                              item.productId,
                              item.quantity,
                              1,
                              item.product.stock
                            )
                          }
                          className="px-4 py-2 text-black hover:bg-gray-100 disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                      </div>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          handleRemoveItem(item.productId)
                        }
                        className="text-red-500 text-sm font-semibold hover:text-red-700 disabled:opacity-40"
                      >
                        {isBusy ? "Please wait..." : "Remove"}
                      </button>

                    </div>

                    {/* ITEM SUBTOTAL */}
                    <p className="text-sm text-gray-600 mt-4">
                      Subtotal:{" "}
                      <span className="font-bold text-black">
                        {formatPrice(
                          item.product.price * item.quantity
                        )}
                      </span>
                    </p>

                  </div>
                </div>
              );
            })}

            {/* CONTINUE SHOPPING */}
            <Link
              href="/"
              className="inline-block text-orange-600 font-semibold hover:underline"
            >
              ← Continue Shopping
            </Link>

          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 h-fit">

            <h2 className="text-xl font-bold text-black mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Items ({totalItems})</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="border-t border-gray-200 pt-5 mt-5">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-black">
                  Total
                </span>

                <span className="text-xl font-bold text-orange-500">
                  {formatPrice(cartTotal)}
                </span>
              </div>
            </div>

            {/* CHECKOUT */}
            <Link
              href="/checkout"
              className="block text-center w-full mt-7 bg-black text-white py-3 rounded-lg font-semibold hover:bg-orange-500 transition-colors"
            >
              Proceed to Checkout
            </Link>

          </div>

        </div>
      </div>
    </main>
  );
}
