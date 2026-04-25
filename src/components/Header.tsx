"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const NAV = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a09]/70 backdrop-blur-md">
        <div className="max-w-7xl px-8 mx-auto h-16 flex items-center justify-between">
          <Link href="/" className="z-50">
            <h2 className="text-xl uppercase text-white hover:text-[#f8fae1] transition">
              nikita<span className="font-bold">kuchma</span>
            </h2>
          </Link>

          <nav className="hidden md:flex gap-8">
            {NAV.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative transition ${
                    isActive
                      ? "text-[#f4fa94]"
                      : "text-white hover:text-[#f4fa94]"
                  }`}
                >
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-1 h-1.5 w-1.5 rounded-full bg-[#f4fa94] transition-all duration-300
                    ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden z-50 flex flex-col gap-1"
          >
            <span
              className={`w-5 h-[2px] bg-white transition ${menuOpen && "rotate-45 translate-y-[6px]"}`}
            />
            <span
              className={`w-5 h-[2px] bg-white transition ${menuOpen && "opacity-0"}`}
            />
            <span
              className={`w-5 h-[2px] bg-white transition ${menuOpen && "-rotate-45 -translate-y-[6px]"}`}
            />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 bg-[#0a0a09] z-40 flex flex-col items-center justify-center gap-6 text-xl transition-all duration-300
        ${menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        {NAV.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className={`transition ${
              pathname === item.href
                ? "text-[#f4fa94]"
                : "text-white hover:text-[#f4fa94]"
            }`}
          >
            {item.name}
          </Link>
        ))}

        <div className="flex gap-4 mt-4">
          <a href="https://www.artstation.com/nikitakuchma">
            <Image
              src="/artstation-brands.svg"
              width={24}
              height={24}
              alt="artstation"
            />
          </a>
          <a href="https://www.linkedin.com/in/nikita-kuchma">
            <Image
              src="/linkedin-brands.svg"
              width={24}
              height={24}
              alt="linkedin"
            />
          </a>
        </div>
      </div>
    </>
  );
}

export default Header;
