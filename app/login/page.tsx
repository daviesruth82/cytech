
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Button } from "../components/button";
import { loginUser } from "../services/authService";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const result = await loginUser({
        email: email.trim(),
        password,
      });

      // Check if the backend returned a token
      if (!result.token) {
        throw new Error("Login successful, but no authentication token was returned.");
      }

      // Clear any previous login data
      localStorage.removeItem("cytechToken");
      localStorage.removeItem("cytechUser");
      sessionStorage.removeItem("cytechToken");
      sessionStorage.removeItem("cytechUser");

      // Store token based on Remember Me selection
      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("cytechToken", result.token);
      storage.setItem("cytechUser", JSON.stringify(result.Userdata));

      // Redirect to homepage
      router.push("/");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl min-h-[550px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-orange-500 text-white p-10">

          <Link href="/" className="mb-6">
            <h1 className="text-5xl font-bold font-mono">
              CY<span className="text-black">TECH</span>
            </h1>
          </Link>

          <p className="text-orange-50 text-center text-lg leading-8 max-w-sm">
            Welcome back! Log in to continue exploring innovative technology
            and smarter solutions.
          </p>

          <div className="mt-10 w-24 h-1 bg-black rounded-full" />

        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-center p-6 sm:p-10">

          {/* Heading */}
          <div className="mb-8">

            <Link href="/" className="md:hidden inline-block mb-6">
              <h1 className="text-3xl font-bold font-mono text-black">
                CY<span className="text-orange-500">TECH</span>
              </h1>
            </Link>

            <h2 className="text-3xl font-bold text-gray-900">
              Welcome Back
            </h2>

            <p className="text-gray-500 mt-2">
              Enter your details to access your account.
            </p>

          </div>

          {/* Login Form */}
          <form
            onSubmit={handleLogin}
            className="flex flex-col gap-5"
          >

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full h-12 px-4 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full h-12 px-4 pr-12 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                >
                  {showPassword ? (
                    <FiEyeOff size={20} />
                  ) : (
                    <FiEye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between gap-2 text-sm">

              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-orange-500 w-4 h-4"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-orange-600 font-semibold hover:underline"
              >
                Forgot password?
              </Link>

            </div>

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="text-red-600 text-sm bg-red-50 p-3 rounded-lg"
              >
                {error}
              </p>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              variant="dark"
              disabled={loading}
              className="w-full h-12 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

          </form>

          {/* Signup Link */}
          <p className="text-sm text-gray-500 text-center mt-6">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-orange-600 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>

          {/* Home Link */}
          <Link
            href="/"
            className="text-sm text-gray-500 text-center mt-5 hover:text-orange-600 transition-colors"
          >
            ← Back to Home
          </Link>

        </div>
      </div>
    </main>
  );
}
