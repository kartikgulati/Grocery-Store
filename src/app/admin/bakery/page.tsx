import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { BakeryManagement } from "@/components/admin/BakeryManagement";
import { BakeryItem } from "@/types";

export default async function AdminBakeryPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  const rawItems = await prisma.bakeryItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Transform items to match BakeryItem interface
  const items: BakeryItem[] = rawItems.map((item) => ({
    ...item,
    images: (Array.isArray(item.images) ? item.images : null) as string[] | null,
    tags: (Array.isArray(item.tags) ? item.tags : null) as string[] | null,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <a href="/admin" className="text-amber-700 hover:text-amber-900 font-medium mb-2 inline-block">
            ← Back to Dashboard
          </a>
          <h1 className="text-2xl font-bold text-gray-900">Manage Bakery Items</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BakeryManagement initialItems={items} />
      </main>
    </div>
  );
}
