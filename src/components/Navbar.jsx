"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Study Material", path: "/study-material" },
    { name: "Gallery", path: "/gallery" },
    { name: "Career", path: "/career" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-blue-300 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="QATI Logo"
            width={120}
            height={40}
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm transition-colors ${link.path === '/'
                  ? pathname === '/'
                    ? "font-semibold text-sky-600"
                    : "text-gray-600 hover:text-black"
                  : pathname.startsWith(link.path)
                    ? "font-semibold text-sky-600"
                    : "text-gray-600 hover:text-black"
                }`}
            >
              {link.name}
            </Link>
          ))}

          <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded text-sm font-medium">
            Sign In
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-2xl text-slate-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`py-3 text-sm ${pathname === link.path
                  ? "font-semibold text-sky-600"
                  : "text-gray-600"
                  }`}
              >
                {link.name}
              </Link>
            ))}

            <button className="mt-3 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded text-sm font-medium">
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}