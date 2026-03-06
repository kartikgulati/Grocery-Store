"use client";

import { useState } from "react";
import { X, Edit, Trash2, Plus } from "lucide-react";
import { BakeryItem } from "@/types";
import { BakeryItemForm } from "./BakeryItemForm";

interface BakeryManagementProps {
  initialItems: BakeryItem[];
}

export function BakeryManagement({ initialItems }: BakeryManagementProps) {
  const [items, setItems] = useState(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDeleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/bakery/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete item");

      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div>
      {/* Add Button */}
      <div className="mb-8">
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition font-semibold"
        >
          <Plus size={20} />
          Add New Item
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-8 bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {editingId ? "Edit Item" : "Add New Item"}
            </h2>
            <button
              onClick={handleFormClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>
          <BakeryItemForm
            itemId={editingId}
            onSuccess={(newItem) => {
              if (editingId) {
                setItems((prev) =>
                  prev.map((item) => (item.id === editingId ? newItem : item))
                );
              } else {
                setItems((prev) => [newItem, ...prev]);
              }
              handleFormClose();
            }}
          />
        </div>
      )}

      {/* Items Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Tags
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {item.price ? `$${item.price.toFixed(2)}` : "—"}
                  </td>
                  <td className="px-6 py-4">
                    {item.isAvailable ? (
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded">
                        Available
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded">
                        Out of Stock
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.tags?.join(", ") || "—"}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => setEditingId(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition"
                    >
                      <Edit size={16} />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      disabled={loading}
                      className="inline-flex items-center gap-1 px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {items.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            No bakery items yet. Add one to get started!
          </div>
        )}
      </div>
    </div>
  );
}
