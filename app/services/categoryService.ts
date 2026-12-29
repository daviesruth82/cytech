
import type { Category } from "../lib/product";

const API_URL = "https://e-commerce-ovfh.onrender.com/api";

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/categories`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const result = await response.json();

  return result.data;
}




export async function getCategoryById(id: string): Promise<Category> {
  const response = await fetch(`${API_URL}/categories/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch category");
  }

  const result = await response.json();

  return result.data;
}
