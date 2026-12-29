
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
} from "react-icons/fi";

import { getCart } from "../services/cartService";

export default function Header() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // FETCH CART COUNT
  useEffect(() => {
    let isActive = true;

    async function fetchCartCount() {
      const token =
        localStorage.getItem("cytechToken") ||
        sessionStorage.getItem("cytechToken");

      if (!token) {
        if (isActive) setCartCount(0);
        return;
      }

      try {
        const cart = await getCart();

        if (isActive) {
          const totalQuantity = cart.items.reduce(
            (total, item) => total + item.quantity,
            0
          );

          setCartCount(totalQuantity);
        }
      } catch (error) {
        console.error("Failed to fetch cart count:", error);

        if (isActive) {
          setCartCount(0);
        }
      }
    }

    // FETCH WHEN HEADER LOADS OR PAGE CHANGES
    fetchCartCount();

    // LISTEN FOR CART AND LOGIN UPDATES
    window.addEventListener("cartUpdated", fetchCartCount);
    window.addEventListener("authChanged", fetchCartCount);

    return () => {
      isActive = false;

      window.removeEventListener("cartUpdated", fetchCartCount);
      window.removeEventListener("authChanged", fetchCartCount);
    };
  }, [pathname]);

  return (
    <header className="w-full h-[80px] bg-white font-sans relative z-50 px-3 sm:px-5 md:px-8 lg:px-10 shadow-sm">

      <div className="w-full h-full flex items-center justify-between gap-3">

        {/* LOGO */}
        <Link href="/" className="shrink-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-mono text-black">
            CY<span className="text-orange-500">TECH</span>
          </h1>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/" className="text-black hover:text-orange-500 transition-colors">
            Home
          </Link>

          <Link href="/Contact" className="text-black hover:text-orange-500 transition-colors">
            Contact
          </Link>

          <Link href="/About" className="text-black hover:text-orange-500 transition-colors">
            About Us
          </Link>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden lg:flex items-center gap-5">

          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative text-black hover:text-orange-500 transition-colors"
          >
            <FiShoppingCart size={24} />

            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          <Link
            href="/signup"
            className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Sign Up
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex lg:hidden items-center gap-4">

          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative text-black"
          >
            <FiShoppingCart size={23} />

            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-black text-2xl sm:text-3xl"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

      </div>

      {/* MOBILE DROPDOWN */}
      {isOpen && (
        <div className="absolute top-full right-3 sm:right-5 w-[220px] bg-white shadow-xl border border-gray-200 rounded-lg lg:hidden flex flex-col items-center gap-5 py-6">

          <nav className="flex flex-col items-center gap-5">
            <Link href="/" onClick={() => setIsOpen(false)} className="text-black hover:text-orange-500 transition-colors">
              Home
            </Link>

            <Link href="/Contact" onClick={() => setIsOpen(false)} className="text-black hover:text-orange-500 transition-colors">
              Contact
            </Link>

            <Link href="/About" onClick={() => setIsOpen(false)} className="text-black hover:text-orange-500 transition-colors">
              About Us
            </Link>
          </nav>

          <Link
            href="/signup"
            onClick={() => setIsOpen(false)}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Sign Up
          </Link>

        </div>
      )}

    </header>
  );
}
