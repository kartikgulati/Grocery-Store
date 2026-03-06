import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br bg-[#004c89] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
            <h2 className="px-8 mt-4 text-sm tracking-wide font-light">
            GLOGOWSKI
          </h2>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
             euro food
          </h1>
          
          <p className="text-xl sm:text-2xl text-amber-100 mb-8 leading-relaxed">
            European groceries, bakery favorites, and fresh cuts — all in one stop.
          </p>
          <p className="text-lg text-amber-50 mb-8">
            New arrivals weekly. Follow our updates and visit today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/bakery"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-black rounded-lg hover:bg-[#fae800] transition font-semibold text-lg"
            >
              Explore Bakery
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#fae800] text-black border-2 border-white rounded-lg hover:bg-amber-600 transition font-semibold text-lg"
            >
              Get a Quote
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
