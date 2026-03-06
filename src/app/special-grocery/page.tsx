import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Special Grocery",
  description:
    "Specialty imported groceries, spices, and hard-to-find European products.",
};

export default function SpecialGroceryPage() {
  const categories = [
    {
      title: "Imported Spices",
      description:
        "Authentic European spices and seasonings for traditional recipes",
    },
    {
      title: "European Snacks",
      description: "Hard-to-find European snacks and specialty items",
    },
    {
      title: "Frozen Specialties",
      description: "Quality frozen meats, vegetables, and prepared dishes",
    },
    {
      title: "Condiments & Sauces",
      description: "Traditional European condiments and specialty sauces",
    },
    {
      title: "Dairy & Cheese",
      description: "Imported cheeses, butter, and dairy products",
    },
    {
      title: "Coffee & Tea",
      description: "Premium imported coffee and specialty teas",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 border-b border-green-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Special Grocery
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Carefully curated selection of imported and specialty products you
            won't find in regular grocery stores.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What We Carry
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-200 p-6 hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {cat.title}
                </h3>
                <p className="text-gray-600">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Shop Special Grocery
          </h2>
          <p className="text-gray-700 mb-4">
            Not all items are available in large supermarkets. Our special
            grocery section focuses on bringing authentic European products and
            hard-to-find specialty items to our community.
          </p>
          <p className="text-gray-700">
            From traditional spices to imported snacks, we carefully select each
            product to ensure quality and authenticity. Many items are directly
            imported to bring you the genuine taste of Europe.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Can't Find Something?
          </h3>
          <p className="text-gray-600 mb-6">
            Looking for a specific item? Let us know! We can often source special
            products with a bit of notice.
          </p>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition font-semibold"
          >
            Request an Item
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
