import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BakeryGrid } from "@/components/bakery/BakeryGrid";
import { BakeryFilters } from "@/components/bakery/BakeryFilters";

export const metadata: Metadata = {
  title: "Bakery",
  description:
    "Fresh European bakery items, bread, pastries, and baked goods made daily.",
};

interface SearchParams {
  search?: string;
  new?: string;
  available?: string;
}

async function getBakeryItems(searchParams: SearchParams) {
  try {
    const items = await prisma.bakeryItem.findMany({
      where: {
        ...(searchParams.search && {
          OR: [
            { name: { contains: searchParams.search } },
            {
              description: {
                contains: searchParams.search,
              },
            },
          ],
        }),
        ...(searchParams.new === "true" && { isNew: true }),
        ...(searchParams.available === "true" && { isAvailable: true }),
      },
      orderBy: { createdAt: "desc" },
    });
    // Transform items to match BakeryItem interface
    return items.map((item) => ({
      ...item,
      images: Array.isArray(item.images) ? (item.images as string[]) : null,
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : null,
    }));
  } catch (error) {
    console.error("Error fetching bakery items:", error);
    return [];
  }
}

export default async function BakeryPage(props: {
  searchParams: Promise<SearchParams>;
}) {
  const searchParams = await props.searchParams;
  const items = await getBakeryItems(searchParams);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 border-b border-amber-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Fresh Bakery
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Authentic European breads, pastries, and baked goods made fresh
            daily. From traditional sourdough to delicate Danish pastries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-8">
            <BakeryFilters currentSearch={searchParams.search} />
          </div>

          {/* Results */}
          {items.length > 0 ? (
            <div>
              <p className="text-gray-600 mb-6">
                Showing {items.length} item{items.length !== 1 ? "s" : ""}
              </p>
              <BakeryGrid items={items} />
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-lg mb-6">
                No items found matching your search.
              </p>
              <Link
                href="/bakery"
                className="inline-flex items-center gap-2 px-6 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-medium"
              >
                View All Items
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
