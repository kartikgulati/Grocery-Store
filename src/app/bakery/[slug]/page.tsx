import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { QuoteForm } from "@/components/quote/QuoteForm";

export const metadata: Metadata = {
  title: "Product Details",
};

async function getBakeryItem(slug: string) {
  try {
    const item = await prisma.bakeryItem.findUnique({
      where: { slug },
    });
    if (!item) return null;
    
    // Ensure images and tags are arrays of strings
    return {
      ...item,
      images: Array.isArray(item.images) ? (item.images as string[]) : [],
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
    };
  } catch (error) {
    console.error("Error fetching bakery item:", error);
    return null;
  }
}

export default async function BakeryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getBakeryItem(slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          href="/bakery"
          className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-900 font-medium transition mb-6"
        >
          <ArrowLeft size={18} />
          Back to Bakery
        </Link>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Section */}
          <div>
            <div className="bg-gray-100 rounded-lg overflow-hidden">
              {item.images && item.images.length > 0 ? (
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  width={500}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="w-full h-96 flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 text-gray-400">
                  <span>No image available</span>
                </div>
              )}
            </div>

            {/* Additional Images */}
            {item.images && item.images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {item.images.slice(1).map((image: string, idx: number) => (
                  <div key={idx} className="bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={image}
                      alt={`${item.name} ${idx + 2}`}
                      width={150}
                      height={150}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div>
            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {item.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="inline-block px-3 py-1 text-sm font-semibold text-white bg-amber-700 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {item.name}
            </h1>

            {item.price && (
              <p className="text-3xl font-bold text-amber-700 mb-6">
                ${item.price.toFixed(2)}
              </p>
            )}

            <p className="text-lg text-gray-600 mb-6">{item.description}</p>

            {/* Long Description */}
            {item.longDescription && (
              <div className="mb-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-gray-900 mb-2">About this item</h3>
                <p className="text-gray-700">{item.longDescription}</p>
              </div>
            )}

            {/* Ingredients */}
            {item.ingredients && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Ingredients</h3>
                <p className="text-gray-700">{item.ingredients}</p>
              </div>
            )}

            {/* Allergens */}
            {item.allergens && (
              <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <h3 className="font-semibold text-red-900 mb-2">
                  ⚠️ Allergens
                </h3>
                <p className="text-red-800">{item.allergens}</p>
              </div>
            )}

            {/* Availability */}
            <div className="mb-8">
              {item.isAvailable ? (
                <p className="text-green-600 font-semibold">✓ In Stock</p>
              ) : (
                <p className="text-red-600 font-semibold">Out of Stock</p>
              )}
            </div>

            {/* CTA */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Interested in this item?
              </h3>
              <p className="text-gray-700 mb-4">
                Request a quote with quantity and special instructions.
              </p>
              <Link
                href={`/quote?item=${item.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-semibold"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Quote Form */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Quick Quote
          </h2>
          <div className="max-w-2xl">
            <QuoteForm preselectedItem={item} />
          </div>
        </div>
      </section>
    </div>
  );
}
