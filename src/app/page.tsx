"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [activeLink, setActiveLink] = useState("HOME");

  const navLinks = [
    { name: "HOME", href: "#home" },
    { name: "ABOUT", href: "#about" },
    { name: "WORK", href: "#work" },
    { name: "CONTACT", href: "#contact" },
  ];

  const handleNavClick = (name: string, href: string) => {
    setActiveLink(name);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => ({
        name: link.name,
        element: document.querySelector(link.href) as HTMLElement
      }));

      const scrollPosition = window.scrollY + 200; // Offset for fixed nav

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveLink(section.name);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-[#152219] relative">
      {/* Left Side Ticker */}
      <div className="fixed left-0 top-0 bottom-0 w-[15px] md:w-[20px] overflow-hidden z-40">
        <div className="animate-scroll-vertical">
          <Image
            src="/images/sidetickers.svg"
            alt="Side Ticker"
            width={20}
            height={0}
            className="w-full h-auto"
          />
          <Image
            src="/images/sidetickers.svg"
            alt="Side Ticker"
            width={20}
            height={0}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Right Side Ticker */}
      <div className="fixed right-0 top-0 bottom-0 w-[15px] md:w-[20px] overflow-hidden z-40">
        <div className="animate-scroll-vertical">
          <Image
            src="/images/sidetickers.svg"
            alt="Side Ticker"
            width={20}
            height={0}
            className="w-full h-auto"
          />
          <Image
            src="/images/sidetickers.svg"
            alt="Side Ticker"
            width={20}
            height={0}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-8 md:py-12">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="flex items-center gap-2 md:gap-3 border border-[#D3FADE] rounded-[23px] px-3 py-2 md:px-5 md:py-3 bg-[#152219]/95 backdrop-blur-sm">
            {/* Navigation Links */}
            <div className="flex items-center gap-2 md:gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.name, link.href)}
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
      <main id="home" className="px-4 md:px-[20px] pt-[120px] md:pt-[140px] pb-[20px] min-h-[60vh">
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
              onClick={() => handleNavClick('CONTACT', '#contact')}
              className="absolute bottom-[18%] right-[8%] bg-[#D3FADE] text-[#000000] px-6 py-2 md:px-8 md:py-3 rounded-[18px] font-bold text-xs md:text-sm hover:bg-[#D3FADE]/90 transition-all duration-300 animate-fade-in-up cursor-pointer"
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

      {/* Section 2 - Creativity and Purpose */}
      <section id="about" className="px-[20px] py-[60px] md:py-[80px]">
        <div className="max-w-7xl mx-auto">
          {/* Heading Image */}
          <div className="mb-12 md:mb-16">
            <Image
              src="/images/sec2text.svg"
              alt="Crafted with creativity and purpose"
              width={0}
              height={0}
              className="w-1/2 h-auto"
            />
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Image 1 */}
            <div className="rounded-[30px] overflow-hidden">
              <Image
                src="/images/sec2img.svg"
                alt="Creative Design"
                width={0}
                height={0}
                className="w-full h-auto"
              />
            </div>

            {/* Image 2 */}
            <div className="rounded-[30px] overflow-hidden">
              <Image
                src="/images/sec2img2.svg"
                alt="Brand Connection"
                width={0}
                height={0}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 - Our Mission */}
      <section className="bg-[#D3FADE] py-[80px] md:py-[100px] overflow-hidden rounded-2xl mx-[20px]">
        {/* Scrolling "OUR MISSION" Text */}
        <div className="mb-12 md:mb-16 overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-scroll">
            <span
              className="text-[#152118] font-bold mx-8"
              style={{
                fontFamily: "'Helvetica Neue', sans-serif",
                fontSize: '120px',
                display: 'inline-block'
              }}
            >
              OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION •
            </span>
            <span
              className="text-[#152118] font-bold mx-8"
              style={{
                fontFamily: "'Helvetica Neue', sans-serif",
                fontSize: '120px',
                display: 'inline-block'
              }}
            >
              OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION •
            </span>
          </div>
        </div>

        {/* Mission Content */}
        <div className="max-w-7xl mx-auto px-[20px]">
          {/* Mission Description */}
          <div className="mb-12 md:mb-16 text-center">
            <p
              className="text-[#152118] text-lg md:text-xl lg:text-2xl font-bold leading-tight tracking-tight max-w-5xl mx-auto"
              style={{ fontFamily: "'Helvetica Neue', sans-serif", lineHeight: '1.3' }}
            >
              At Pixelated Web Designer, our mission is to transform ideas into powerful digital experiences through creativity, innovation, and precision. We build websites that don&apos;t just look good — they perform, inspire, and help brands grow online.
            </p>
          </div>

          {/* Mission Image */}
          <div className="w-full">
            <Image
              src="/images/missionimg.svg"
              alt="Our Mission"
              width={0}
              height={0}
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Section 4 - Our Work */}
      <section id="work" className="bg-[#152219] py-[80px] md:py-[100px]">
        {/* Our Work Header */}
        <div className="max-w-7xl mx-auto px-[20px] mb-[60px] md:mb-[80px]">
          <Image
            src="/images/ourwork.svg"
            alt="Our Work"
            width={0}
            height={0}
            className="w-full h-auto"
          />
        </div>

        {/* Card Stack Container */}
        <div className="relative min-h-[400vh]">
          {/* Card 1 - EXHIBIT A - ALBERTA */}
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="relative w-full h-[80vh] mx-[5%]">
              {/* Left Label */}
              <div className="absolute left-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  EXHIBIT A
                </button>
              </div>

              {/* Card Image */}
              <div className="w-full h-full rounded-[40px] overflow-hidden border-4 border-[#D3FADE]">
                <Image
                  src="/images/card1.svg"
                  alt="Alberta Project"
                  width={0}
                  height={0}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Label */}
              <div className="absolute right-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  ALBERTA
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 - EXHIBIT B - GRINGO */}
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="relative w-full h-[80vh] mx-[5%]">
              {/* Left Label */}
              <div className="absolute left-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  EXHIBIT B
                </button>
              </div>

              {/* Card Image */}
              <div className="w-full h-full rounded-[40px] overflow-hidden border-4 border-[#D3FADE]">
                <Image
                  src="/images/card2.svg"
                  alt="Gringo Project"
                  width={0}
                  height={0}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Label */}
              <div className="absolute right-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  GRINGO
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 - EXHIBIT C - BANKAI */}
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="relative w-full h-[80vh] mx-[5%]">
              {/* Left Label */}
              <div className="absolute left-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  EXHIBIT C
                </button>
              </div>

              {/* Card Image */}
              <div className="w-full h-full rounded-[40px] overflow-hidden border-4 border-[#D3FADE]">
                <Image
                  src="/images/card3.svg"
                  alt="Bankai Project"
                  width={0}
                  height={0}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Label */}
              <div className="absolute right-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  BANKAI
                </button>
              </div>
            </div>
          </div>

          {/* Card 4 - EXHIBIT D - HARMAS */}
          <div className="sticky top-0 h-screen flex items-center justify-center">
            <div className="relative w-full h-[80vh] mx-[5%]">
              {/* Left Label */}
              <div className="absolute left-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  EXHIBIT D
                </button>
              </div>

              {/* Card Image */}
              <div className="w-full h-full rounded-[40px] overflow-hidden border-4 border-[#D3FADE]">
                <Image
                  src="/images/card4.svg"
                  alt="Harmas Project"
                  width={0}
                  height={0}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Label */}
              <div className="absolute right-[3%] top-[50%] -translate-y-1/2 z-10">
                <button className="bg-[#152219] text-[#D3FADE] border-2 border-[#D3FADE] px-6 py-3 rounded-[20px] font-bold text-sm">
                  HARMAS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - Get in touch / Contact Form */}
      <section id="contact" className="bg-[#152219] py-[80px] md:py-[100px]">
        <div className="max-w-4xl mx-auto px-[20px]">
          {/* Heading */}
          <h2
            className="text-[#D3FADE] text-5xl md:text-6xl lg:text-7xl font-normal text-center mb-12 md:mb-16"
            style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
          >
            Get in touch
          </h2>

          {/* Contact Form */}
          <div className="border-2 border-[#D3FADE] rounded-[40px] p-8">
            <form className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-[#D3FADE] text-sm mb-2"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  className="w-full bg-transparent border border-[#D3FADE] rounded-[15px] px-4 py-3 text-[#D3FADE] placeholder-[#D3FADE]/50 focus:outline-none focus:border-[#D3FADE]/80"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[#D3FADE] text-sm mb-2"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your email"
                  className="w-full bg-transparent border border-[#D3FADE] rounded-[15px] px-4 py-3 text-[#D3FADE] placeholder-[#D3FADE]/50 focus:outline-none focus:border-[#D3FADE]/80"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                />
              </div>

              {/* Phone Number Field */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[#D3FADE] text-sm mb-2"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Your Phone Number"
                  className="w-full bg-transparent border border-[#D3FADE] rounded-[15px] px-4 py-3 text-[#D3FADE] placeholder-[#D3FADE]/50 focus:outline-none focus:border-[#D3FADE]/80"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className="bg-[#D3FADE] text-[#152219] px-12 py-2 rounded-[25px] font-bold text-sm hover:bg-[#D3FADE]/90 transition-all duration-300"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#152219] py-8">
        <div className="max-w-7xl mx-auto px-[20px]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left - Email */}
            <div className="text-left">
              <p
                className="text-[#D3FADE]/60 text-xs mb-1"
                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
              >
                E-mail
              </p>
              <a
                href="mailto:info@something.com"
                className="text-[#D3FADE] text-xl md:text-2xl font-normal hover:underline"
                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
              >
                info@something.com
              </a>
            </div>

            {/* Center - Social Icons & Copyright */}
            <div className="flex flex-col items-center gap-4">
              {/* Social Icons */}
              <div className="flex items-center gap-4">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#D3FADE] flex items-center justify-center hover:bg-[#D3FADE]/10 transition-all duration-300"
                >
                  <Image
                    src="/images/x.svg"
                    alt="X"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="https://telegram.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[#D3FADE] flex items-center justify-center hover:bg-[#D3FADE]/10 transition-all duration-300"
                >
                  <Image
                    src="/images/tele.svg"
                    alt="Telegram"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </a>
              </div>

              {/* Copyright */}
              <p
                className="text-[#D3FADE]/60 text-sm"
                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
              >
                PixelatedDesigners©2025
              </p>
            </div>

            {/* Right - Email & Links */}
            <div className="text-right">
              <p
                className="text-[#D3FADE]/60 text-xs mb-1"
                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
              >
                E-mail
              </p>
              <p
                className="text-[#D3FADE] text-xl md:text-2xl font-bold mb-2"
                style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
              >
                CONTACT US
              </p>
              <div className="flex gap-4 justify-end text-sm">
                <a
                  href="#"
                  className="text-[#D3FADE]/60 hover:text-[#D3FADE] underline"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Privacy and policy
                </a>
                <a
                  href="#"
                  className="text-[#D3FADE]/60 hover:text-[#D3FADE] underline"
                  style={{ fontFamily: "'Helvetica Neue', sans-serif" }}
                >
                  Terms and Conditions
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
