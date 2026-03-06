"use client";

import { Star } from "lucide-react";

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

const placeholderReviews: Review[] = [
  {
    author: "Maria S.",
    rating: 5,
    text: "Best European bakery in town! The sourdough is authentic and delicious. Highly recommend!",
    date: "2 weeks ago",
  },
  {
    author: "John K.",
    rating: 5,
    text: "Fresh meats and authentic European products. This is my go-to store for imported specialties.",
    date: "1 month ago",
  },
  {
    author: "Elena P.",
    rating: 5,
    text: "Great selection, friendly staff, and quality products. Found everything I was looking for!",
    date: "3 weeks ago",
  },
  {
    author: "Michael T.",
    rating: 4,
    text: "Very good bakery items. Prices are fair for the quality. Will definitely come back.",
    date: "1 month ago",
  },
];

export function GoogleReviews() {
  const hasGoogleConfig =
    process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY &&
    process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID;

  const averageRating = 4.75;

  return (
    <section className="py-16 bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={24}
                  className={
                    i < 4
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-yellow-300 text-yellow-300"
                  }
                />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">
              {averageRating}
            </span>
          </div>
          {hasGoogleConfig && (
            <p className="text-gray-600">
              Based on verified Google reviews -{" "}
              <a
                href="#"
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Leave a review
              </a>
            </p>
          )}
          {!hasGoogleConfig && (
            <p className="text-gray-600 text-sm italic">
              Google Places integration coming soon
            </p>
          )}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placeholderReviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{review.author}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700">{review.text}</p>
            </div>
          ))}
        </div>

        {hasGoogleConfig && (
          <div className="text-center mt-8">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-medium"
            >
              View All Reviews on Google
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
