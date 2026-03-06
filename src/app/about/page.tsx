import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Glogowski Euro Food Ltd and our commitment to quality.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br bg-[#004c89] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-amber-100">
            Your trusted neighborhood European grocery and bakery
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Glogowski Euro Food Ltd was founded with a simple mission: to bring
              authentic European groceries, fresh bakery products, and premium meats
              to our community.
            </p>
            <p>
              What started as a passion for quality European products has grown into
              a trusted local business. We're committed to sourcing the finest
              ingredients and products, many directly imported from Europe.
            </p>
            <p>
              Whether you're looking for traditional bread, specialty spices, or
              hard-to-find imported items, you'll find it here. We take pride in
              serving our community with quality, authenticity, and exceptional
              customer service.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-amber-50 border-y border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4 text-shadow-[0_0_0_#cc2e75] ">✓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-700">
                We only carry products we're proud to serve to our families. Every
                item is carefully selected.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Authenticity</h3>
              <p className="text-gray-700">
                Genuine European products, recipes, and traditions. We preserve the
                authentic taste of Europe.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-700">
                We're part of your neighborhood. We listen, we care, and we're
                always here to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">🥖 Bakery</h3>
              <p className="text-gray-700">
                Fresh bread and pastries baked daily using traditional European
                methods and authentic recipes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">🥩 Meat</h3>
              <p className="text-gray-700">
                Premium fresh and specialty meats from trusted suppliers. Custom cuts
                available on request.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">
                🌶️ Specialty Groceries
              </h3>
              <p className="text-gray-700">
                Imported spices, snacks, condiments, and hard-to-find products you
                won't find elsewhere.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">🍽️ Deli</h3>
              <p className="text-gray-700">
                Cold cuts, cheeses, prepared salads, and ready-to-eat dishes. Perfect
                for quick meals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Visit Us Today
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Experience authentic European groceries, fresh bakery, and premium meats
            in one convenient location.
          </p>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Hours:</strong> Mon-Sat 9am-8pm, Sun 10am-6pm
            </p>
            <p>
              <strong>Address:</strong> 123 European Lane, Food City, FC 12345
            </p>
            <p>
              <strong>Phone:</strong> (123) 456-7890
            </p>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://maps.google.com/?q=Glogowski+Euro+Food"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-semibold"
            >
              Get Directions
            </a>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white text-amber-700 border-2 border-amber-700 rounded-lg hover:bg-amber-50 transition font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
