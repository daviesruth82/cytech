
'use client';

import { Button } from "./button";

export default function Hero() {
  return (
    <section className="w-full min-h-[500px] bg-white flex flex-col md:flex-row">

      {/* Hero Text */}
      <div className="w-full md:w-[60%] min-h-[350px] md:h-[500px] bg-white flex flex-col justify-center items-center gap-5 px-4 text-center">

        <h3 className="text-base sm:text-lg font-semibold text-orange-500">
          Pro.Beyond.
        </h3>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-[#111111] font-sans">
          iPhone 18 PRO
        </h1>

        <p className="text-sm sm:text-base text-gray-600">
          Created to change the way you see the world.
        </p>

        <Button
          variant="dark"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3"
        >
          Shop Now
        </Button>

      </div>

      {/* Hero Image */}
      <div className="w-full md:w-[40%] h-[300px] sm:h-[400px] md:h-[500px] bg-[#F5F5F5]">

        <img
          src="https://i.ebayimg.com/images/g/QGMAAeSwqYhqvxNI/s-l1600.webp"
          alt="iPhone 18 Pro"
          className="w-full h-full object-contain"
        />

      </div>

    </section>
  );
}
