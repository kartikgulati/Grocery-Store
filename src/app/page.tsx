import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Clock, Mail } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { HeroSection } from "@/components/home/HeroSection";
import { NewArrivals } from "@/components/home/NewArrivals";
import { FacebookFeed } from "@/components/home/FacebookFeed";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FAQ } from "@/components/home/FAQ";

export const metadata: Metadata = {
  title: "Home",
};

async function getNewArrivals() {
  try {
    const items = await prisma.bakeryItem.findMany({
      where: { isNew: true, isAvailable: true },
      take: 6,
      orderBy: { createdAt: "desc" },
    });
    // Transform items to match BakeryItem interface
    return items.map((item) => ({
      ...item,
      images: Array.isArray(item.images) ? (item.images as string[]) : null,
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : null,
    }));
  } catch (error) {
    console.error("Error fetching new arrivals:", error);
    return [];
  }
}

export default async function Home() {
  const newArrivals = await getNewArrivals();

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Quick Info Bar */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start gap-3">
              <Clock className="text-[#004c89] flex-shrink-0 mt-1" size={20} />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Mon - Sat</p>
                <p className="text-gray-600">9:00 AM - 8:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-[#004c89] flex-shrink-0 mt-1" size={20} />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Email Us</p>
                <p className="text-gray-600">Eurofoods@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="text-[#004c89] flex-shrink-0 mt-1" size={20} />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Location</p>
                <p className="text-gray-600">123 European Lane</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-[#004c89] flex-shrink-0 mt-1" size={20} />
              <div className="text-sm">
                <p className="font-semibold text-gray-900">Call Us</p>
                <p className="text-gray-600">(123) 456-7890</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://maps.google.com/?q=Glogowski+Euro+Food"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#004c89] hover:text-[#003a66] font-medium transition"
            >
              <MapPin size={18} />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* New Arrivals / New Releases */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              New Arrivals
            </h2>
            <p className="text-gray-600">
              Fresh products added weekly. Explore our latest selections.
            </p>
          </div>

          {newArrivals.length > 0 ? (
            <NewArrivals items={newArrivals} />
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-600">No new arrivals yet. Check back soon!</p>
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              href="/bakery"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-medium"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Facebook Feed */}
      <section className="py-16 bg-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Latest Updates
            </h2>
            <p className="text-gray-600">
              Follow us on Facebook for news, special offers, and promotions.
            </p>
          </div>
          <FacebookFeed />
        </div>
      </section>

      {/* Google Reviews */}
      <GoogleReviews />

      {/* Featured Categories */}
      <FeaturedCategories />

      {/* CTA Section */}
      <section className="py-16 bg-[#004c89] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Need pricing for a custom order?
          </h2>
          <p className="text-lg text-amber-50 mb-8">
            Request a quote in seconds. Fill out our simple form and we'll get back
            to you with pricing and availability.
          </p>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#fae800] text-black border-2 border-white rounded-lg hover:bg-amber-50 transition font-semibold"
          >
            Request a Quote
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />
    </div>
  );
}
