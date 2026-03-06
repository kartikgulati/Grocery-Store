import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Bakery",
    description: "Fresh bread, pastries, and baked goods made daily",
    href: "/bakery",
    bgColor: "from-amber-50 to-orange-50",
    borderColor: "border-amber-200",
  },
  {
    name: "Meat",
    description: "Premium fresh and specialty cuts",
    href: "/meat",
    bgColor: "from-red-50 to-pink-50",
    borderColor: "border-red-200",
  },
  {
    name: "Special Grocery",
    description: "Imported and specialty products",
    href: "/special-grocery",
    bgColor: "from-green-50 to-emerald-50",
    borderColor: "border-green-200",
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Shop by Category
          </h2>
          <p className="text-gray-600">
            Browse our collections of premium products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className={`relative group overflow-hidden rounded-lg border-2 ${category.borderColor} p-8 bg-gradient-to-br ${category.bgColor} hover:shadow-lg transition`}
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-700 mb-4">{category.description}</p>
                <div className="inline-flex items-center gap-2 text-amber-700 font-semibold group-hover:gap-3 transition">
                  View Collection
                  <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
