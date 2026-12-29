
import type { Product, ProductParams } from "../lib/product";

const API_URL = "https://e-commerce-ovfh.onrender.com/api/v1";

// GET ALL PRODUCTS
export async function getProducts(
  params: ProductParams = {}
): Promise<Product[]> {
  const queryParams = new URLSearchParams();

  if (params.search) {
    queryParams.append("search", params.search);
  }

  if (params.categoryId) {
    queryParams.append("categoryId", params.categoryId);
  }

  const query = queryParams.toString();

  const response = await fetch(
    `${API_URL}/product${query ? `?${query}` : ""}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result: {
    message: string;
    data: Product[];
  } = await response.json();

  return result.data;
}

// GET PRODUCT BY ID
export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_URL}/product/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  const result: {
    message: string;
    data: Product;
  } = await response.json();

  return result.data;
}
