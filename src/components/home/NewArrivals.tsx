"use client";

import Image from "next/image";
import Link from "next/link";
import { BakeryItem } from "@/types";

interface NewArrivalsProps {
  items: BakeryItem[];
}

export function NewArrivals({ items }: NewArrivalsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-lg border border-gray-200 hover:border-amber-300 hover:shadow-lg transition overflow-hidden"
        >
          {/* Image Container */}
          <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
            {item.images && item.images.length > 0 ? (
              <Image
                src={item.images[0]}
                alt={item.name}
                fill
                className="object-cover hover:scale-105 transition"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 text-gray-400">
                <span>No image</span>
              </div>
            )}
            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2 py-1 text-xs font-semibold text-white bg-amber-700 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
              {item.name}
            </h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {item.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
              {item.price && (
                <span className="text-lg font-bold text-amber-700">
                  ${item.price.toFixed(2)}
                </span>
              )}
              <Link
                href={`/bakery/${item.slug}`}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-white bg-amber-700 hover:bg-amber-800 rounded transition"
              >
                View
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
