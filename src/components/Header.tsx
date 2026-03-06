"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/bakery", label: "Bakery" },
  { href: "/meat", label: "Meat" },
  { href: "/special-grocery", label: "Special Grocery" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#004c89] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-bold text-xl text-amber-900 hover:text-amber-700 transition"
          >
            <Image
              src="/assets/logo.jpg"
              alt="Glogowski Euro Food Ltd"
              width={200}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-white hover:text-black hover:bg-[#fae800] rounded-md transition"
              >
                {link.label}
              </Link>
            ))}
            {session?.user && (
              <Link
                href="/admin"
                className="px-3 py-2 text-sm font-medium text-white hover:text-black hover:bg-[#fae800] rounded-md transition"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right Side Actions */ }
          <div className="flex items-center gap-4">
            {session?.user ? (
              <button
                onClick={() => signOut()}
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-white bg-amber-700 hover:bg-amber-800 rounded-md transition"
              >
                Sign Out
              </button>
            ) : (
              <Link
                href="/quote"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-black bg-[#fae800] hover:bg-[#d2c400] rounded-md transition"
              >
                Get a Quote
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-amber-700 hover:bg-amber-50 rounded-md transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {session?.user && (
              <Link
                href="/admin"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-amber-700 hover:bg-amber-50 rounded-md transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            )}
            <Link
              href="/quote"
              className="block px-3 py-2 text-base font-medium text-white bg-amber-700 hover:bg-amber-800 rounded-md transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get a Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
