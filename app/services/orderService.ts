
const API_URL = "https://e-commerce-ovfh.onrender.com/api/v1";

export type CreateOrderData = {
  fullName: string;
  phone: string;
  address: string;
  state: string;
  lga: string;
  paymentMethod: "CARD" | "CASH_ON_DELIVERY";
};

export async function createOrder(orderData: CreateOrderData) {
  const token =
    localStorage.getItem("cytechToken") ||
    sessionStorage.getItem("cytechToken");

  if (!token) {
    throw new Error("Please log in to continue.");
  }

  const response = await fetch(`${API_URL}/order`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      typeof result?.error === "string"
        ? result.error
        : result?.error?.message ||
          result?.message ||
          "Unable to create your order.";

    throw new Error(errorMessage);
  }

  return result;
}
