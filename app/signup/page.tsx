
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Button } from "../components/button";
import { signupUser } from "../services/authService";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await signupUser({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });

      setSuccess(
        result?.data?.message ||
        result?.message ||
        "Registration successful. Please check your email."
      );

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

      <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-orange-500 text-white p-10">

          <Link href="/" className="mb-6">
            <h1 className="text-5xl font-bold font-mono">
              CY<span className="text-black">TECH</span>
            </h1>
          </Link>

          <p className="text-orange-50 text-center text-lg leading-8 max-w-sm">
            Welcome to a world of innovative technology and smarter solutions.
            Create an account and discover gadgets designed for everyday life.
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
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Please fill in your details to sign up.
            </p>

          </div>

          {/* Signup Form */}
          <form
            onSubmit={handleSignup}
            className="flex flex-col gap-5"
          >

            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
                className="w-full h-12 px-4 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
            </div>

            {/* Email Address */}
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
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="w-full h-12 px-4 pr-12 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <FiEyeOff size={20} />
                  ) : (
                    <FiEye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="w-full h-12 px-4 pr-12 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <FiEyeOff size={20} />
                  ) : (
                    <FiEye size={20} />
                  )}
                </button>
              </div>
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

            {/* Success Message */}
            {success && (
              <p
                role="status"
                className="text-green-700 text-sm bg-green-50 p-3 rounded-lg"
              >
                {success}
              </p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="dark"
              disabled={loading}
              className="w-full h-12 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>

          </form>

          {/* Login Link */}
          <p className="text-sm text-gray-500 text-center mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-orange-600 font-semibold hover:text-orange-700 hover:underline"
            >
              Log in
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
