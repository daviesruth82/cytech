
"use client";

import { useEffect, useState } from "react";
import ProductCard from "./productcard";

import type { Product } from "../lib/product";
import { getProducts } from "../services/productService";

// HARDCODED CATEGORIES
const categories = [
  { name: "Smartphones", value: "phones" },
  { name: "Laptops", value: "laptops" },
  { name: "Tablets", value: "tablets" },
  { name: "Smartwatches", value: "smartwatches" },
  { name: "Audio", value: "audio" },
  { name: "Gaming", value: "gaming" },
  { name: "Accessories", value: "accessories" },
  { name: "Home Appliances", value: "home appliances" },
  { name: "Electronics", value: "electronics" },
];

export default function Product() {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("all");

  const [products, setProducts] = useState<Product[]>([]);

  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState("");

  // FETCH ALL PRODUCTS FROM API
  useEffect(() => {
    let isActive = true;

    async function fetchProducts() {
      try {
        setLoadingProducts(true);
        setProductError("");

        const data = await getProducts();

        if (!isActive) return;

        setProducts(data);
      } catch (error) {
        console.error("Product error:", error);

        if (isActive) {
          setProductError("Failed to load products. Please try again.");
          setProducts([]);
        }
      } finally {
        if (isActive) {
          setLoadingProducts(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, []);

  // FILTER PRODUCTS BY CATEGORY
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) =>
            product.category?.name.trim().toLowerCase() ===
            selectedCategory
        );

  // GET SELECTED CATEGORY NAME
  const selectedCategoryName =
    categories.find(
      (category) => category.value === selectedCategory
    )?.name;

  return (
    <section className="w-full min-h-[500px] bg-white font-sans py-12">

      {/* SECTION HEADING */}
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

      {/* CATEGORIES */}
      <div className="w-[95%] mx-auto flex gap-3 overflow-x-auto pb-4 mb-6">

        {/* ALL PRODUCTS */}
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

        {/* DISPLAY HARDCODED CATEGORIES */}
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setSelectedCategory(category.value)}
            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === category.value
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100"
            }`}
          >
            {category.name}
          </button>
        ))}

      </div>

      {/* PRODUCT HEADING */}
      <div className="w-[95%] mx-auto flex justify-between items-center mb-5">

        <h3 className="text-xl font-bold text-[#111111]">
          {selectedCategory === "all"
            ? "Featured Products"
            : selectedCategoryName}
        </h3>

        <span className="text-sm text-gray-500">
          {loadingProducts
            ? "Loading..."
            : `${filteredProducts.length} Products`}
        </span>

      </div>

      {/* PRODUCT GRID */}
      <div className="w-[95%] mx-auto flex flex-wrap justify-center gap-4">

        {/* LOADING PRODUCTS */}
        {loadingProducts && (
          <div className="w-full py-16 text-center">
            <p className="text-gray-500">
              Loading products...
            </p>
          </div>
        )}

        {/* PRODUCT ERROR */}
        {!loadingProducts && productError && (
          <div className="w-full py-16 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              Something went wrong
            </h3>

            <p className="text-red-500 mt-2">
              {productError}
            </p>

            <button
              onClick={() => setSelectedCategory("all")}
              className="mt-5 text-orange-500 font-semibold hover:underline"
            >
              View all products
            </button>
          </div>
        )}

        {/* DISPLAY PRODUCTS */}
        {!loadingProducts &&
          !productError &&
          filteredProducts.length > 0 &&
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        {/* EMPTY PRODUCTS */}
        {!loadingProducts &&
          !productError &&
          filteredProducts.length === 0 && (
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
