import React from "react";
import Title from "./ui/Title";

async function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="flex justify-center items-center border-b border-[#282827]">
        <h1
          className="text-white font-semibold uppercase text-center
          text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
          py-24 sm:py-32 md:py-40 lg:py-52
        "
        >
          I’m Nikita, an <br />
          <span className="text-[#f4fa94]">concept designer</span>
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-10 md:gap-0 py-16 sm:py-24 md:py-32">
        <div className="w-full md:w-1/2">
          <Title>About</Title>
        </div>

        <div className="w-full md:w-1/2">
          <p className="text-[#c4c4c4] text-base sm:text-lg leading-relaxed">
            I’m Nikita — a concept designer specializing in weapon design. I
            create detailed and functional weapon concepts, combining strong
            visual identity with technical accuracy. My work focuses on realism,
            form, and storytelling through design. Explore my portfolio to see
            my latest creations.
          </p>

          <button
            className="cursor-pointer transition duration-200 
            bg-[#282827] hover:bg-[#363635] 
            px-5 py-3 sm:px-6 sm:py-4 mt-6
          "
          >
            MORE ABOUT ME
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
