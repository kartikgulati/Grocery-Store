import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description: "Deli menu and ready-to-eat options available daily.",
};

export default function MenuPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 border-b border-purple-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Menu
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Fresh prepared dishes and ready-to-eat options available daily. Perfect
            for a quick meal or special occasions.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Deli Section */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Deli Counter
              </h2>
              <div className="space-y-4">
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">
                    Cold Cuts & Imported Meats
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Selection of traditional European cold cuts, sliced to order
                  </p>
                </div>
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">Cheese Selection</h3>
                  <p className="text-gray-600 text-sm">
                    Imported and specialty cheeses available
                  </p>
                </div>
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">Prepared Salads</h3>
                  <p className="text-gray-600 text-sm">
                    Fresh prepared salads made daily
                  </p>
                </div>
              </div>
            </div>

            {/* Ready to Eat */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Ready-to-Eat
              </h2>
              <div className="space-y-4">
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">
                    Traditional Prepared Dishes
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Authentic European recipes prepared fresh
                  </p>
                </div>
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">Hot Items</h3>
                  <p className="text-gray-600 text-sm">
                    Seasonal hot foods available for immediate purchase
                  </p>
                </div>
                <div className="border-b-2 border-gray-200 pb-4">
                  <h3 className="font-semibold text-gray-900">Custom Orders</h3>
                  <p className="text-gray-600 text-sm">
                    Special dishes prepared for events and gatherings
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="mt-12 bg-purple-50 border-2 border-purple-200 rounded-lg p-8">
            <h3 className="font-semibold text-gray-900 mb-2">Daily Availability</h3>
            <p className="text-gray-700 mb-4">
              Menu items vary based on daily availability and seasonal offerings.
            </p>
            <p className="text-gray-700">
              For custom orders or specific requests, please call us or submit a
              quote request. We're happy to accommodate special dietary needs and
              preferences.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
