
import Link from "next/link";

export default function Contact() {
  return (
    <main className="w-full min-h-screen bg-gray-50 font-sans text-black">

      {/* Hero Section */}
      <section className="bg-orange-500 text-white px-5 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-[3px] mb-3">
          Get in Touch
        </p>

        <h1 className="text-4xl md:text-5xl font-bold">
          Contact CYTECH
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-orange-50 text-base md:text-lg leading-7">
          Have a question, need assistance, or want to know more about our
          products? We'd love to hear from you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-3xl font-bold">
                Let's Talk
              </h2>

              <p className="text-gray-600 mt-3 leading-7">
                Our team is ready to help with product enquiries, orders,
                technical questions, and anything else you need.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
                ✉
              </div>

              <div>
                <h3 className="font-bold text-lg">Email Us</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Send us an email and we'll get back to you.
                </p>
                <a
                  href="mailto:support@cytech.com"
                  className="text-orange-600 font-medium mt-2 inline-block hover:underline"
                >
                  support@cytech.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
                ☎
              </div>

              <div>
                <h3 className="font-bold text-lg">Call Us</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Speak directly with our support team.
                </p>
                <a
                  href="tel:+2340000000000"
                  className="text-orange-600 font-medium mt-2 inline-block hover:underline"
                >
                  +234 000 000 0000
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-xl">
                📍
              </div>

              <div>
                <h3 className="font-bold text-lg">Our Location</h3>
                <p className="text-gray-500 text-sm mt-1">
                  We'd love to hear from you wherever you are.
                </p>
                <p className="text-orange-600 font-medium mt-2">
                  Nigeria
                </p>
              </div>
            </div>

            {/* Additional Message */}
            <div className="bg-black text-white rounded-xl p-6 mt-2">
              <h3 className="text-xl font-bold">
                Need help with an order?
              </h3>
              <p className="text-gray-300 text-sm leading-6 mt-2">
                Contact our team with your order details and we'll help you
                resolve any issues.
              </p>

              <Link
                href="/"
                className="inline-block mt-4 text-orange-400 font-semibold hover:text-orange-300"
              >
                Explore our products →
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">
              Send Us a Message
            </h2>

            <p className="text-gray-500 text-sm mt-2 mb-7">
              Fill in the form below and we'll be happy to assist you.
            </p>

            <form className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="What is your message about?"
                  required
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full p-4 border border-gray-300 rounded-lg outline-none resize-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}
