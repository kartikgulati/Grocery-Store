import { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/quote/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Get a quote for custom orders, bulk purchases, or specific items.",
};

function QuoteFormSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-12 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-12 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );
}

export default async function QuotePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 border-b border-amber-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Request a Quote
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Fill out this form to get pricing and availability for specific items,
            bulk orders, or custom requests. We'll get back to you shortly.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<QuoteFormSkeleton />}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-700 text-white rounded-full font-bold mb-4">
                1
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fill out the form</h3>
              <p className="text-gray-600 text-sm">
                Tell us what you're looking for and your preferred contact method.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-700 text-white rounded-full font-bold mb-4">
                2
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">We review</h3>
              <p className="text-gray-600 text-sm">
                Our team will review your request and check availability.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-700 text-white rounded-full font-bold mb-4">
                3
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Get your quote</h3>
              <p className="text-gray-600 text-sm">
                We'll contact you with pricing and pickup details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Want to call us instead?
          </h2>
          <p className="text-gray-600 mb-6">
            Our team is ready to help you with any questions.
          </p>
          <a
            href="tel:(123)456-7890"
            className="inline-flex items-center gap-2 px-8 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-semibold text-lg"
          >
            Call (123) 456-7890
          </a>
        </div>
      </section>
    </div>
  );
}
