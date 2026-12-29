
export type CartProduct = {
  id: string;
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
};

export type CartItem = {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  product: CartProduct;
};

export type Cart = {
  id: string;
  total: number;
  items: CartItem[];
};

const API_URL = "https://e-commerce-ovfh.onrender.com/api/v1";

// GET AUTHENTICATION TOKEN
function getToken(): string {
  const token =
    localStorage.getItem("cytechToken") ||
    sessionStorage.getItem("cytechToken");

  if (!token) {
    throw new Error("Please log in to use your cart.");
  }

  return token;
}

// REUSABLE CART API REQUEST
async function cartRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      typeof result?.error === "string"
        ? result.error
        : result?.error?.message ||
          result?.message ||
          "Something went wrong. Please try again.";

    throw new Error(errorMessage);
  }

  return result;
}

// GET USER CART
export async function getCart(): Promise<Cart> {
  const result = await cartRequest<{
    message: string;
    data: Cart;
  }>("/cart");

  return result.data;
}

// ADD PRODUCT TO CART
export async function addToCart(
  productId: string,
  quantity: number
): Promise<CartItem> {
  const result = await cartRequest<{
    message: string;
    data: CartItem;
  }>("/cart/items", {
    method: "POST",
    body: JSON.stringify({
      productId,
      quantity,
    }),
  });

  return result.data;
}

// UPDATE CART ITEM QUANTITY
export async function updateCartItem(
  productId: string,
  quantity: number
): Promise<CartItem> {
  const result = await cartRequest<{
    message: string;
    data: CartItem;
  }>(`/cart/items/${productId}`, {
    method: "PUT",
    body: JSON.stringify({ quantity }),
  });

  return result.data;
}

// REMOVE PRODUCT FROM CART
export async function removeCartItem(
  productId: string
): Promise<string> {
  const result = await cartRequest<{
    message: string;
  }>(`/cart/items/${productId}`, {
    method: "DELETE",
  });

  return result.message;
}

// CLEAR CART
export async function clearCart(): Promise<string> {
  const result = await cartRequest<{
    message: string;
  }>("/cart", {
    method: "DELETE",
  });

  return result.message;
}
