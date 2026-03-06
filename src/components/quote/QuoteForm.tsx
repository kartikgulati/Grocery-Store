"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BakeryItem } from "@/types";
import { X, Plus, Minus } from "lucide-react";
import { generateReferenceNumber } from "@/lib/utils";

interface QuoteFormProps {
  preselectedItem?: BakeryItem | null;
}

interface CartItem {
  itemName: string;
  itemSlug?: string;
  quantity: number;
}

export function QuoteForm({ preselectedItem }: QuoteFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredContact: "email",
    specialInstructions: "",
    preferredPickupDate: "",
    preferredPickupTime: "",
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(
    preselectedItem
      ? [{ itemName: preselectedItem.name, itemSlug: preselectedItem.slug, quantity: 1 }]
      : []
  );

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addItem = () => {
    setCartItems([...cartItems, { itemName: "", quantity: 1 }]);
  };

  const removeItem = (idx: number) => {
    setCartItems(cartItems.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: string, value: string | number) => {
    const updated = [...cartItems];
    updated[idx] = { ...updated[idx], [field]: value };
    setCartItems(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Validate
      if (!formData.name || !formData.email || !formData.phone) {
        throw new Error("Please fill in all required fields");
      }

      if (cartItems.length === 0) {
        throw new Error("Please add at least one item to your quote");
      }

      // Submit
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: cartItems,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to submit quote");
      }

      const data = await response.json();
      setReferenceNumber(data.referenceNumber);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        preferredContact: "email",
        specialInstructions: "",
        preferredPickupDate: "",
        preferredPickupTime: "",
      });
      setCartItems([]);

      // Scroll to success message
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center">
        <div className="text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold text-green-900 mb-2">Quote Submitted!</h2>
        <p className="text-green-800 mb-4">
          Thank you for your quote request. We'll review your request and get back
          to you soon.
        </p>
        <div className="bg-white rounded-lg p-4 mb-6 inline-block">
          <p className="text-sm text-gray-600">Reference Number</p>
          <p className="text-2xl font-mono font-bold text-green-700">
            {referenceNumber}
          </p>
        </div>
        <p className="text-sm text-green-700 mb-6">
          We will contact you via {formData.preferredContact} shortly.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition font-medium"
        >
          Submit Another Quote
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          {error}
        </div>
      )}

      {/* Contact Information */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-gray-900 mb-4">
          Your Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
          <select
            name="preferredContact"
            value={formData.preferredContact}
            onChange={handleInputChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          >
            <option value="email">Contact via Email</option>
            <option value="call">Contact via Phone Call</option>
            <option value="text">Contact via Text</option>
          </select>
        </div>
      </div>

      {/* Items */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg text-gray-900">Items</h3>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium text-white bg-amber-700 hover:bg-amber-800 rounded transition"
          >
            <Plus size={16} />
            Add Item
          </button>
        </div>

        {cartItems.length === 0 && (
          <p className="text-gray-500 text-center py-8">No items added yet</p>
        )}

        <div className="space-y-3">
          {cartItems.map((item, idx) => (
            <div key={idx} className="flex gap-3 items-end">
              <input
                type="text"
                placeholder="Item name"
                value={item.itemName}
                onChange={(e) => updateItem(idx, "itemName", e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                required
              />
              <div className="flex items-center gap-1 border border-gray-300 rounded-lg">
                <button
                  type="button"
                  onClick={() =>
                    updateItem(idx, "quantity", Math.max(1, item.quantity - 1))
                  }
                  className="p-2 hover:bg-gray-100"
                >
                  <Minus size={16} />
                </button>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(idx, "quantity", parseInt(e.target.value) || 1)
                  }
                  className="w-12 text-center border-0 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateItem(idx, "quantity", item.quantity + 1)
                  }
                  className="p-2 hover:bg-gray-100"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Details */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-gray-900 mb-4">
          Additional Details
        </h3>
        <textarea
          name="specialInstructions"
          placeholder="Any special requests or instructions?"
          value={formData.specialInstructions}
          onChange={handleInputChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
        />
      </div>

      {/* Pickup Details */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-gray-900 mb-4">
          Preferred Pickup
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="date"
            name="preferredPickupDate"
            value={formData.preferredPickupDate}
            onChange={handleInputChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
          <input
            type="time"
            name="preferredPickupTime"
            value={formData.preferredPickupTime}
            onChange={handleInputChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Submit Quote Request"}
      </button>
    </form>
  );
}
