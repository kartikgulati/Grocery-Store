import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Meat",
  description: "Premium fresh meats and specialty cuts from trusted suppliers.",
};

export default function MeatPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-pink-50 border-b border-red-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Premium Meats
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Fresh, high-quality meats sourced from trusted suppliers. Specialty
            cuts and traditional European preparations available.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2>What We Offer</h2>
            <p>
              At Glogowski Euro Food, we're committed to providing the finest
              quality meats for your family. Our selection includes:
            </p>
            <ul>
              <li>Fresh beef, pork, and poultry</li>
              <li>Specialty European cuts and preparations</li>
              <li>House-made sausages and deli meats</li>
              <li>Seasonal game and specialty items</li>
              <li>Custom cuts made to order</li>
            </ul>

            <h2>Quality Standards</h2>
            <p>
              All our meats are carefully selected and handled to ensure the
              highest quality. We work with trusted suppliers who share our
              commitment to excellence.
            </p>

            <h2>Ordering & Bulk Purchases</h2>
            <p>
              Need meat for a special occasion or bulk purchase? We offer custom
              orders and can accommodate larger quantities with advance notice.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-12 bg-red-50 border-2 border-red-200 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Custom Cut?
            </h3>
            <p className="text-gray-600 mb-6">
              Request a quote for specific meats or bulk orders.
            </p>
            <Link
              href="/quote?category=meat"
              className="inline-flex items-center gap-2 px-8 py-3 bg-red-700 text-white rounded-lg hover:bg-red-800 transition font-semibold"
            >
              Request a Quote
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
