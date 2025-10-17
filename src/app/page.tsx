"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [activeLink, setActiveLink] = useState("HOME");

  const navLinks = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "WORK", href: "#work" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#152219] px-4 py-8 md:py-12">
      {/* Navigation Section */}
      <nav className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 md:gap-3 border border-[#D3FADE] rounded-[23px] px-3 py-2 md:px-5 md:py-3">
            {/* Navigation Links */}
            <div className="flex items-center gap-2 md:gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => setActiveLink(link.name)}
                  className={`px-3 py-2 md:px-6 md:py-3 rounded-[18px] border border-[#D3FADE] text-[11px] md:text-[12px] font-bold transition-all duration-300 ${
                    activeLink === link.name
                      ? "bg-[#D3FADE] text-[#000000]"
                      : "text-[#D3FADE] hover:bg-[#D3FADE]/10"
                  }`}
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 md:gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 md:w-9 md:h-9 rounded-[15px] border-2 border-[#D3FADE] flex items-center justify-center hover:bg-[#D3FADE]/10 transition-all duration-300"
              >
                <Image
                  src="/images/x.svg"
                  alt="X"
                  width={15}
                  height={15}
                  className="w-4 h-4"
                />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 md:w-9 md:h-9 rounded-[15px] border-2 border-[#D3FADE] flex items-center justify-center hover:bg-[#D3FADE]/10 transition-all duration-300"
              >
                <Image
                  src="/images/tele.svg"
                  alt="Telegram"
                  width={15}
                  height={15}
                  className="w-4 h-4"
                />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="px-[20px] pt-[40px] pb-[20px] min-h-[calc(100vh-120px)]">
        <div className="relative flex items-center justify-center h-full">
          {/* Background Hero Image */}
          <Image
            src="/images/heroraw.svg"
            alt="Hero Background"
            width={0}
            height={0}
            className="w-full h-auto max-h-[85vh] object-contain animate-fade-in"
            priority
          />

          {/* Overlayed Content */}
          <div className="absolute inset-0 flex flex-col items-center px-[8%]">
            {/* PIXELATED Text SVG - positioned 10% from top, centered horizontally */}
            <div className="w-full max-w-6xl absolute top-[18%]">
              <Image
                src="/images/herotext.svg"
                alt="Pixelated"
                width={0}
                height={0}
                className="w-full h-auto animate-slide-in-left"
                style={{
                  animationDelay: '0.3s',
                  opacity: 0,
                  animationFillMode: 'forwards'
                }}
              />
            </div>

            {/* Contact Us Button - Positioned at bottom right of the hero area */}
            <button
              className="absolute bottom-[18%] right-[8%] bg-[#D3FADE] text-[#000000] px-6 py-2 md:px-8 md:py-3 rounded-[18px] font-bold text-xs md:text-sm hover:bg-[#D3FADE]/90 transition-all duration-300 animate-fade-in-up"
              style={{
                fontFamily: "'Helvetica Neue', sans-serif",
                animationDelay: '0.8s',
                opacity: 0,
                animationFillMode: 'forwards'
              }}
            >
              CONTACT US
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
