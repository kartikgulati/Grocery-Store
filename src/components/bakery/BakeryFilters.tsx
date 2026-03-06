"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, X } from "lucide-react";

interface BakeryFiltersProps {
  currentSearch?: string;
}

export function BakeryFilters({ currentSearch }: BakeryFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(currentSearch || "");

  const handleSearch = (value: string) => {
    setSearch(value);
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }
    router.push(`/bakery?${params.toString()}`);
  };

  const toggleNew = () => {
    const params = new URLSearchParams(searchParams);
    if (params.get("new") === "true") {
      params.delete("new");
    } else {
      params.set("new", "true");
    }
    router.push(`/bakery?${params.toString()}`);
  };

  const clearFilters = () => {
    setSearch("");
    router.push("/bakery");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-3 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
          </div>
        </div>

        {/* New Toggle */}
        <button
          onClick={toggleNew}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            searchParams.get("new") === "true"
              ? "bg-amber-700 text-white"
              : "bg-gray-200 text-gray-900 hover:bg-gray-300"
          }`}
        >
          New Only
        </button>

        {/* Clear Button */}
        {(search || searchParams.get("new")) && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            <X size={18} />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
