import Link from "next/link";
import { Facebook, Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Store Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Glogowski Euro Food Ltd</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Address</p>
                  <p>123 European Lane, Food City, FC 12345</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p>(123) 456-7890</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Clock size={18} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Hours</p>
                  <p>Mon - Sat: 9am - 8pm</p>
                  <p>Sun: 10am - 6pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/bakery" className="hover:text-white transition">
                  Bakery
                </Link>
              </li>
              <li>
                <Link href="/meat" className="hover:text-white transition">
                  Meat
                </Link>
              </li>
              <li>
                <Link
                  href="/special-grocery"
                  className="hover:text-white transition"
                >
                  Special Grocery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-lg mb-4">Connect With Us</h3>
            <p className="text-sm text-gray-300 mb-4">
              Follow our latest updates, special offers, and new arrivals.
            </p>
            <div className="flex gap-4">
              <a
                href={process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Map and CTA */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-2">Get Directions</h4>
              <p className="text-sm text-gray-300 mb-4">
                Visit us at our store location to experience our fresh products.
              </p>
              <a
                href="https://maps.google.com/?q=Glogowski+Euro+Food"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#fae800] hover:text-amber-400 transition text-sm"
              >
                <MapPin size={16} />
                Open in Google Maps
              </a>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Need a Quote?</h4>
              <p className="text-sm text-gray-300 mb-4">
                Request pricing for bulk orders or custom items.
              </p>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 text-[#fae800] hover:text-amber-400 transition text-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm text-gray-400">
              © {currentYear} Glogowski Euro Food Ltd. All rights reserved.
            </p>
            <p className="text-center text-xs text-gray-500 mt-2">
              European groceries • Bakery • Fresh meat • Special imports
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
