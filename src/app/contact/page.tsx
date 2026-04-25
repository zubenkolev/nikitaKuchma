"use client";

import Map from "@/components/Map";
import Title from "@/components/ui/Title";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyToClipboard = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => toast("Email copied"))
      .catch(() => toast("Failed to copy"));
  };

  return (
    <main
      className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-32 
      flex flex-col md:flex-row gap-16"
    >
      <div className="w-full md:w-1/2 text-[#c4c4c4] flex flex-col gap-4">
        <Title>Contact</Title>

        <p className="flex items-center gap-2">
          <img src="/location-dot-solid.svg" className="w-5 h-5 opacity-70" />
          Pavlograd, Ukraine
        </p>

        <p
          onClick={() => copyToClipboard("nikita.kuchma.02@gmail.com")}
          className="flex items-center gap-2 cursor-pointer group w-fit"
        >
          <Image src="/envelope-solid.svg" width={20} height={20} alt="email" />
          <span className="relative text-white group-hover:text-[#f4fa94] transition">
            nikita.kuchma.02@gmail.com
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#f4fa94] transition-all duration-300 group-hover:w-full"></span>
          </span>
        </p>

        <div className="flex gap-4 ">
          <a href="https://www.artstation.com/nikitakuchma">
            <Image
              src="/artstation-brands.svg"
              width={22}
              height={22}
              alt="artstation"
              className="opacity-70 hover:opacity-100 hover:scale-110 transition"
            />
          </a>
          <a href="https://www.linkedin.com/in/nikita-kuchma">
            <Image
              src="/linkedin-brands.svg"
              width={22}
              height={22}
              alt="linkedin"
              className="opacity-70 hover:opacity-100 hover:scale-110 transition"
            />
          </a>
        </div>

        <div className="h-40 md:h-full border border-[#282827]">
          <Map />
        </div>
      </div>

      <form
        action="https://formspree.io/f/xkgzgqkq"
        method="POST"
        className="w-full md:w-1/2 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#8e8e8d] uppercase">Email</label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-transparent border-b border-[#282827] 
              focus:border-[#f4fa94] outline-none 
              text-white py-3 transition"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#8e8e8d] uppercase">Message</label>
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="bg-transparent border-b border-[#282827] 
              focus:border-[#f4fa94] outline-none 
              text-white py-3 min-h-[120px] resize-none transition"
          />
        </div>

        <button
          type="submit"
          className="mt-4 w-fit px-6 py-3 
            bg-[#282827] text-white uppercase text-sm tracking-wide
            hover:bg-[#363635] hover:text-[#f4fa94]
            transition"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
