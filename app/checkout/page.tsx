
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getCart } from "../services/cartService";
import type { Cart } from "../services/cartService";
import { createOrder } from "../services/orderService";
import { initializePayment } from "../services/paymentService";

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    state: "",
    lga: "",
  });

  useEffect(() => {
    async function fetchCart() {
      try {
        const data = await getCart();
        setCart(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load cart."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCart();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(price / 100);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      // Step 1: Create the order
      const result = await createOrder({
        ...formData,
        paymentMethod: "CARD",
      });

      console.log("Order created:", result);

      // Step 2: Get the order ID
      const orderId = result.data.order.id;

      // Step 3: Initialize Paystack payment
      const payment = await initializePayment(orderId);

      console.log("Payment initialized:", payment);

      // Step 4: Redirect customer to Paystack
      window.location.href = payment.authorizationUrl;

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-600">Loading checkout...</p>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-semibold mb-3">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-6">
          Add some products before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Checkout</h1>
      <p className="text-gray-500 mb-10">
        Complete your delivery details to place your order.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Delivery Information */}
        <div>
          <h2 className="text-xl font-semibold mb-6">
            Delivery Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+234..."
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Delivery Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your street address"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                State
              </label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter your state"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Local Government Area (LGA)
              </label>
              <input
                type="text"
                name="lga"
                value={formData.lga}
                onChange={handleChange}
                placeholder="Enter your LGA"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium py-3 rounded-md transition"
            >
              {submitting ? "Redirecting to Payment..." : "Proceed to Payment"}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit">
          <h2 className="text-xl text-gray-800 font-semibold mb-6">
            Order Summary
          </h2>

          <div className="space-y-5">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-4 border-b border-gray-200 pb-4"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {item.product.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-medium whitespace-nowrap text-gray-800">
                  {formatPrice(item.product.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-300">
            <span className="font-semibold text-gray-800 text-lg">
              Total
            </span>
            <span className="font-bold text-xl text-orange-500">
              {formatPrice(total)}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-5">
            Payment method: Card
          </p>

          <Link
            href="/cart"
            className="block text-center text-orange-500 hover:text-orange-600 mt-6 text-sm"
          >
            Return to Cart
          </Link>
        </div>
      </div>
    </section>
  );
}
