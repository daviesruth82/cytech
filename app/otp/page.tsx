
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "../components/button";
import { verifyOtp, resendOtp } from "../services/authService";

export default function OtpPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Get the email from the URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const userEmail = params.get("email");

    if (userEmail) {
      setEmail(userEmail);
    }
  }, []);

  // Verify OTP
  async function handleVerify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (otp.length !== 6) {
      setError("Please enter the 6-digit OTP sent to your email.");
      return;
    }

    try {
      setLoading(true);

      const result = await verifyOtp(email.trim(), otp);

      setSuccess(result.message || "Email verified successfully!");
      setOtp("");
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

  // Resend OTP
  async function handleResendOtp() {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }

    try {
      setResending(true);

      const result = await resendOtp(email.trim());

      setSuccess(result.message || "A new OTP has been sent to your email.");
      setOtp("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to resend OTP. Please try again."
      );
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-10">

        {/* Logo */}
        <Link href="/" className="inline-block mb-8">
          <h1 className="text-3xl font-bold font-mono text-black">
            CY<span className="text-orange-500">TECH</span>
          </h1>
        </Link>

        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Verify Your Email
          </h2>

          <p className="text-gray-500 mt-3 leading-6">
            We've sent a one-time password (OTP) to your email address.
            Enter the code below to verify your account.
          </p>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleVerify} className="flex flex-col gap-5">

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-black outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            />
          </div>

          {/* OTP */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-700">
              Enter OTP
            </label>

            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              maxLength={6}
              required
              className="w-full h-14 px-4 border border-gray-300 rounded-lg text-black text-center text-2xl tracking-[0.5em] font-semibold outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            />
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

          {/* Verify Button */}
          <Button
            type="submit"
            variant="dark"
            disabled={loading || resending}
            className="w-full h-12 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </Button>
        </form>

        {/* Resend OTP */}
        <div className="text-sm text-gray-500 text-center mt-6">
          Didn't receive the code?{" "}
          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resending || loading}
            className="text-orange-600 font-semibold hover:text-orange-700 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resending ? "Resending..." : "Resend OTP"}
          </button>
        </div>

        {/* Login Link */}
        <p className="text-sm text-gray-500 text-center mt-6">
          Already verified?{" "}
          <Link
            href="/login"
            className="text-orange-600 font-semibold hover:underline"
          >
            Log in
          </Link>
        </p>

        {/* Home Link */}
        <Link
          href="/"
          className="block text-sm text-gray-500 text-center mt-5 hover:text-orange-600 transition-colors"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}
