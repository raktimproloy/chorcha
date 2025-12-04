"use client"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Logo from "../../../../public/images/Logo.png"

// Dynamic nav items
const navItems = [
  { label: "ফিচারসমূহ", href: "/" },
  { label: "চর্চা সাফল্য", href: "/about" },
  { label: "সাবস্ক্রিপশন", href: "/services" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full shadow bg-[#121212]  fixed top-0 left-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="text-2xl font-bold text-gray-800">
            <Image src={Logo} alt="Logo" width={60} height={60} />
          </Link>
        </div>

        {/* Middle: Nav Items */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-[#017A47] transition">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Login Button */}
        <div className="hidden md:block">
          <Link
            href="/login"
            className="px-5 py-2 bg-[#017A47] text-white rounded-[8px] shadow loginBtn hover:bg-[#017a48a9] transition"
          >
            সাইন আপ করো
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t shadow">
          <ul className="flex flex-col gap-4 p-4 text-white font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block w-full py-1 hover:text-[#017A47]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <Link
              href="/login"
              className="px-5 py-2 bg-[#017A47] text-white rounded-xl shadow w-fit"
            >
              সাইন আপ করো
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
}
