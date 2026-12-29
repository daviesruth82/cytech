
const API_URL = "https://e-commerce-ovfh.onrender.com/api/v1";

export type SignupData = {
  name: string;
  email: string;
  password: string;
};

export async function signupUser(userData: SignupData) {
  const response = await fetch(`${API_URL}/user/signUp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(userData),
  });

  const responseText = await response.text();

  console.log("Signup status:", response.status);
  console.log("Signup response:", responseText);

  let result;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(
      result.error?.message ||
      result.message ||
      result.error ||
      "Signup failed"
    );
  }

  return result;
}

// Verify OTP
export async function verifyOtp(email: string, otp: string) {
  const response = await fetch(`${API_URL}/user/verify-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email,
      otp,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || result.message || "OTP verification failed"
    );
  }

  return result;
}


// resend otp
export async function resendOtp(email: string) {
  const response = await fetch(`${API_URL}/user/resend-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || result.message || "Failed to resend OTP"
    );
  }

  return result;
}

// login


export type LoginData = {
  email: string;
  password: string;
};

export async function loginUser(userData: LoginData) {
  const response = await fetch(`${API_URL}/user/login`, {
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
      result.error?.message ||
      result.message ||
      "Login failed"
    );
  }

  return result;
}

