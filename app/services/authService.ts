
const API_URL = "https://e-commerce-ovfh.onrender.com/api";

export type SignupData = {
  email: string;
  password: string;
  fullName: string;
};

export async function signupUser(userData: SignupData) {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(userData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Registration failed. Please try again."
    );
  }

  return result;
}
