"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "Do you offer custom cakes?",
    answer:
      "Yes! We offer custom cakes for special occasions. Please contact us at least 2-3 days in advance with your requirements. You can request a quote through our Get a Quote form.",
  },
  {
    question: "What are your hours?",
    answer:
      "We're open Monday to Saturday from 9 AM to 8 PM, and Sunday from 10 AM to 6 PM. We're closed on major holidays.",
  },
  {
    question: "Do you offer bulk orders?",
    answer:
      "Absolutely! We specialize in bulk orders for events and businesses. Please submit a quote request with your specific needs and we'll provide pricing.",
  },
  {
    question: "Are your items imported authentic?",
    answer:
      "Yes, our European products are carefully sourced to ensure authenticity and quality. Many items are directly imported from Europe.",
  },
  {
    question: "What is your pickup and delivery policy?",
    answer:
      "Products are available for in-store pickup. Please specify your preferred pickup time when requesting a quote. We do not currently offer delivery.",
  },
  {
    question: "Do you have allergen information?",
    answer:
      "Yes! Each product includes allergen information. For detailed allergen details, please ask our staff or contact us directly.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Find answers to common questions about our store and products.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden transition hover:border-amber-300"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === idx ? null : idx)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-amber-50 transition text-left"
              >
                <span className="font-semibold text-gray-900">
                  {item.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-amber-700 transition ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 py-4 bg-amber-50 border-t border-amber-100 text-gray-700">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-amber-50 rounded-lg border-2 border-amber-200 p-8 text-center">
          <p className="text-gray-700 mb-4">
            Can't find the answer you're looking for? Contact us directly!
          </p>
          <a
            href="tel:(123)456-7890"
            className="inline-flex items-center gap-2 px-6 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-medium"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
