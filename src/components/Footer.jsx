import React from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegramPlane,
  FaYoutube,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="w-full bg-[#00aeff] text-white font-sans"
    >
      <h2 id="footer-heading" className="sr-only">
        PATH IAS Academy Footer
      </h2>

      {/* Social Links */}
      <div className="w-full py-6 sm:py-8 border-b border-white/20 flex flex-col items-center px-4">
        <h3 className="text-sm sm:text-base font-bold tracking-wider uppercase">
          Social Links
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mt-4">
          <a
            href="#"
            aria-label="Facebook"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-sky-600 transition-all duration-300"
          >
            <FaFacebookF />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-pink-600 transition-all duration-300"
          >
            <FaInstagram />
          </a>

          <a
            href="#"
            aria-label="Telegram"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-sky-500 transition-all duration-300"
          >
            <FaTelegramPlane />
          </a>

          <a
            href="#"
            aria-label="YouTube"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-red-600 transition-all duration-300"
          >
            <FaYoutube />
          </a>

          <a
            href="#"
            aria-label="X (Twitter)"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
          >
            <FaXTwitter />
          </a>

          <a
            href="#"
            aria-label="LinkedIn"
            className="w-10 h-10 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-700 transition-all duration-300"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Logo */}
        <div className="space-y-4">
          <div className="bg-white border overflow-hidden rounded-md shadow-inner max-w-[160px]">
            <Image
              src="/images/logo.png"
              alt="PATH IAS Academy Logo"
              width={160}
              height={80}
              className="w-full h-auto object-contain"
            />
          </div>

          <p className="text-xs font-medium tracking-wide opacity-90">
            सफलता मंजिल है रास्ता है PATH
          </p>
        </div>

        {/* Explore */}
        <nav aria-label="Explore Links">
          <h3 className="text-base font-bold mb-4">Explore</h3>

          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:underline">
                » Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                » CGPSC
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                » UPSC
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                » Become a Mentor
              </a>
            </li>
          </ul>
        </nav>

        {/* Useful Links */}
        <nav aria-label="Useful Links">
          <h3 className="text-base font-bold mb-4">Useful Links</h3>

          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:underline">
                » Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                » Terms of Use
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                » Refund Policy
              </a>
            </li>
          </ul>
        </nav>

        {/* Head Office */}
        <div className="space-y-3">
          <h3 className="text-base font-bold">
            Contact Info (Head Office)
          </h3>

          <address className="not-italic text-xs sm:text-sm leading-relaxed opacity-90">
            📍 18/1, 3rd Floor, Old Rajendra Nagar, Opposite Agarwal Sweets,
            New Delhi - 110060
          </address>

          <p className="text-xs sm:text-sm opacity-90">
            📞 Delhi - 8448812922
          </p>

          <p className="text-xs sm:text-sm opacity-90">
            ✉ info@pathiasacademy.com
          </p>
        </div>

        {/* Branch Office */}
        <div className="space-y-3">
          <h3 className="text-base font-bold">
            Contact Info (Branch Office)
          </h3>

          <address className="not-italic text-xs sm:text-sm leading-relaxed opacity-90">
            📍 PATH Campus, Near CSEB Office, Near CM House, Civil Lines,
            Raipur - 492001
          </address>

          <p className="text-xs sm:text-sm opacity-90">
            📞 Raipur - 8224922922, 7828112222
          </p>

          <p className="text-xs sm:text-sm opacity-90">
            ✉ info@pathiasacademy.com
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full py-6 px-4 sm:px-6 text-xs">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="font-semibold tracking-wider uppercase">
              Download App From
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
            {/* Copyright */}
            <div className="bg-white/20 rounded-full lg:rounded-l px-4 py-3 text-center lg:text-left">
              © 2024 H AND Y EDUCATIONAL SERVICES PVT LTD. All rights reserved.
            </div>

            {/* App Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg flex items-center justify-center gap-3 border border-white/20 transition"
              >
                <FaApple size={22} />
                <span className="text-[10px] text-left leading-tight">
                  Download on the <br />
                  <strong className="text-sm">App Store</strong>
                </span>
              </a>

              <a
                href="#"
                className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg flex items-center justify-center gap-3 border border-white/20 transition"
              >
                <FaGooglePlay size={20} />
                <span className="text-[10px] text-left leading-tight">
                  Get it on <br />
                  <strong className="text-sm">Google Play</strong>
                </span>
              </a>
            </div>

            {/* Developer */}
            <div className="bg-white/20 rounded-full lg:rounded-r px-4 py-3 text-center lg:text-right">
              Developed By{" "}
              <span className="font-semibold hover:underline cursor-pointer">
                Gloitel
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;