
"use client";

import { useState } from "react";
import ProductCard from "./productcard";
import { products, categories } from "../lib/product";
import type { Category } from "../lib/product";

export default function Product() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category | "all">("all");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <section className="w-full min-h-[500px] bg-white font-sans py-12">

      {/* Section Heading */}
      <div className="w-[95%] mx-auto mb-8">
        <p className="text-orange-500 font-semibold text-sm mb-2">
          EXPLORE OUR COLLECTION
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
          Shop by Category
        </h2>

        <p className="text-gray-500 mt-2">
          Find the perfect gadgets for your everyday needs.
        </p>
      </div>

      {/* Categories */}
      <div className="w-[95%] mx-auto flex gap-3 overflow-x-auto pb-4 mb-6">

        <button
          onClick={() => setSelectedCategory("all")}
          className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
            selectedCategory === "all"
              ? "bg-orange-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-orange-100"
          }`}
        >
          All Products
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === category.id
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            }`}
          >
            {category.name}
          </button>
        ))}

      </div>

      {/* Product Heading */}
      <div className="w-[95%] mx-auto flex justify-between items-center mb-5">
        <h3 className="text-xl font-bold text-[#111111]">
          {selectedCategory === "all"
            ? "Featured Products"
            : categories.find(
                (category) => category.id === selectedCategory
              )?.name}
        </h3>

        <span className="text-sm text-gray-500">
          {filteredProducts.length} Products
        </span>
      </div>

      {/* Product Grid */}
      <div className="w-[95%] mx-auto flex flex-wrap justify-center gap-4">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="w-full py-16 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              No products available
            </h3>

            <p className="text-gray-500 mt-2">
              We're adding products to this category soon.
            </p>

            <button
              onClick={() => setSelectedCategory("all")}
              className="mt-5 text-orange-500 font-semibold hover:underline"
            >
              View all products
            </button>
          </div>
        )}

      </div>

    </section>
  );
}
