
const API_URL = "https://e-commerce-ovfh.onrender.com/api/v1";

export type PaymentResponse = {
  authorizationUrl: string;
  reference: string;
};

export async function initializePayment(
  orderId: string
): Promise<PaymentResponse> {
  const token =
    localStorage.getItem("cytechToken") ||
    sessionStorage.getItem("cytechToken");

  if (!token) {
    throw new Error("Please log in to continue.");
  }

  const response = await fetch(`${API_URL}/order/${orderId}/pay`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      typeof result?.error === "string"
        ? result.error
        : result?.error?.message ||
          result?.message ||
          "Unable to initialize payment.";

    throw new Error(errorMessage);
  }

  return result;
}
