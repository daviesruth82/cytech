
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
} from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full h-[80px] bg-white font-sans relative z-50 px-3 sm:px-5 md:px-8 lg:px-10 shadow-sm">

      <div className="w-full h-full flex items-center justify-between gap-3">

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-mono text-black">
            CY<span className="text-orange-500">TECH</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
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

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-black hover:text-orange-500 transition-colors"
          >
            <FiShoppingCart size={24} />

            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          {/* Sign Up */}
          <Link
            href="/signup"
            className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-4">

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-black"
          >
            <FiShoppingCart size={23} />

            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black text-2xl sm:text-3xl"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-3 sm:right-5 w-[220px] bg-white shadow-xl border border-gray-200 rounded-lg lg:hidden flex flex-col items-center gap-5 py-6">

          <nav className="flex flex-col items-center gap-5">

            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-black hover:text-orange-500 transition-colors"
            >
              Home
            </Link>

            <Link
              href="/Contact"
              onClick={() => setIsOpen(false)}
              className="text-black hover:text-orange-500 transition-colors"
            >
              Contact
            </Link>

            <Link
              href="/About"
              onClick={() => setIsOpen(false)}
              className="text-black hover:text-orange-500 transition-colors"
            >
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
