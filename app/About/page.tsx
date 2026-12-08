
import Link from "next/link";

export default function About() {
  return (
    <main className="w-full bg-white font-sans text-black">

      {/* Hero Section */}
      <section className="w-full bg-orange-500 py-20 px-5 sm:px-10">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-black font-semibold uppercase tracking-widest text-sm mb-4">
            Get to know us
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-white">CYTECH</span>
          </h1>

          <p className="text-white text-base sm:text-lg leading-8 max-w-2xl mx-auto">
            Bringing technology closer to you through quality gadgets,
            innovative products and smarter everyday solutions.
          </p>

        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Who We Are
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Technology Made Simple.
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              Welcome to Cytech, your destination for modern gadgets
              and technology products. We believe technology should make
              everyday life easier, more productive and more enjoyable.
            </p>

            <p className="text-gray-600 leading-8">
              Our goal is to provide customers with access to quality
              electronic devices and useful technology products, all
              through a convenient shopping experience.
            </p>
          </div>

          {/* Brand Card */}
          <div className="bg-gray-100 rounded-2xl p-10 min-h-[300px] flex flex-col justify-center items-center text-center">

            <h2 className="text-5xl sm:text-6xl font-bold font-mono">
              CY<span className="text-orange-500">TECH</span>
            </h2>

            <p className="text-gray-500 mt-5 max-w-xs leading-7">
              Your everyday destination for smarter technology.
            </p>

            <div className="w-20 h-1 bg-orange-500 rounded-full mt-6" />

          </div>

        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-gray-50 py-16 px-5 sm:px-10">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
              Explore Cytech
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold">
              What We Offer
            </h2>

            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Discover technology products designed to fit your lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Smartphones */}
            <div className="bg-white p-7 rounded-xl border border-gray-200 hover:border-orange-500 hover:shadow-lg transition">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="font-bold text-lg mb-2">Smartphones</h3>
              <p className="text-gray-500 text-sm leading-6">
                Explore smartphones with features for work, entertainment
                and everyday communication.
              </p>
            </div>

            {/* Laptops */}
            <div className="bg-white p-7 rounded-xl border border-gray-200 hover:border-orange-500 hover:shadow-lg transition">
              <div className="text-3xl mb-4">💻</div>
              <h3 className="font-bold text-lg mb-2">Laptops</h3>
              <p className="text-gray-500 text-sm leading-6">
                Find devices to support productivity, creativity and
                everyday computing.
              </p>
            </div>

            {/* Audio */}
            <div className="bg-white p-7 rounded-xl border border-gray-200 hover:border-orange-500 hover:shadow-lg transition">
              <div className="text-3xl mb-4">🎧</div>
              <h3 className="font-bold text-lg mb-2">Audio Devices</h3>
              <p className="text-gray-500 text-sm leading-6">
                Discover headphones, earbuds and audio accessories
                for your listening experience.
              </p>
            </div>

            {/* Accessories */}
            <div className="bg-white p-7 rounded-xl border border-gray-200 hover:border-orange-500 hover:shadow-lg transition">
              <div className="text-3xl mb-4">⌚</div>
              <h3 className="font-bold text-lg mb-2">Accessories</h3>
              <p className="text-gray-500 text-sm leading-6">
                Shop useful technology accessories that complement
                your devices and daily routine.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-5 sm:px-10 py-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-3">
            The Cytech Difference
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold">
            Why Choose Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="text-center p-6">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-5">
              ✓
            </div>

            <h3 className="font-bold text-lg mb-3">
              Quality Products
            </h3>

            <p className="text-gray-500 text-sm leading-7">
              We aim to offer products that meet customers' everyday
              technology needs.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-5">
              ♡
            </div>

            <h3 className="font-bold text-lg mb-3">
              Customer Focus
            </h3>

            <p className="text-gray-500 text-sm leading-7">
              We want every customer to enjoy a simple and convenient
              shopping experience.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-5">
              ⚡
            </div>

            <h3 className="font-bold text-lg mb-3">
              Innovation
            </h3>

            <p className="text-gray-500 text-sm leading-7">
              We embrace technology that helps people work, connect
              and live better.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-black text-white py-16 px-5 text-center">

        <h2 className="text-3xl sm:text-4xl font-bold mb-5">
          Ready to Explore <span className="text-orange-500">Cytech?</span>
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto leading-7 mb-8">
          Discover our collection of gadgets and find the technology
          that works for you.
        </p>

        <Link
          href="/"
          className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
        >
          Explore Products
        </Link>

      </section>

    </main>
  );
}
