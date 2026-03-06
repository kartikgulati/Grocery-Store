import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  // Fetch statistics
  const bakeryItemCount = await prisma.bakeryItem.count();
  const quoteRequestCount = await prisma.quoteRequest.count();
  const contactMessageCount = await prisma.contactMessage.count();
  const pendingQuotes = await prisma.quoteRequest.count({
    where: { status: "pending" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {session.user.email}</p>
          </div>
          {/* <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
              Sign Out
            </button>
          </form> */}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Bakery Items
            </h3>
            <p className="text-3xl font-bold text-gray-900">{bakeryItemCount}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Quote Requests
            </h3>
            <p className="text-3xl font-bold text-gray-900">{quoteRequestCount}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Pending Quotes
            </h3>
            <p className="text-3xl font-bold text-orange-600">{pendingQuotes}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Contact Messages
            </h3>
            <p className="text-3xl font-bold text-gray-900">{contactMessageCount}</p>
          </div>
        </div>

        {/* Management Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bakery Items */}
          <Link
            href="/admin/bakery"
            className="bg-white rounded-lg border border-gray-200 p-8 hover:border-amber-300 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Bakery Items</h2>
            <p className="text-gray-600 mb-4">
              Add, edit, or delete bakery products. Manage inventory and pricing.
            </p>
            <span className="inline-flex items-center gap-2 text-amber-700 font-semibold">
              Manage Items →
            </span>
          </Link>

          {/* Quote Requests */}
          <Link
            href="/admin/quotes"
            className="bg-white rounded-lg border border-gray-200 p-8 hover:border-amber-300 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Quote Requests</h2>
            <p className="text-gray-600 mb-4">
              View and manage customer quote requests. Update statuses and follow up.
            </p>
            <span className="inline-flex items-center gap-2 text-amber-700 font-semibold">
              View Requests →
            </span>
          </Link>

          {/* Contact Messages */}
          <Link
            href="/admin/messages"
            className="bg-white rounded-lg border border-gray-200 p-8 hover:border-amber-300 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Messages</h2>
            <p className="text-gray-600 mb-4">
              Review customer contact form submissions and inquiries.
            </p>
            <span className="inline-flex items-center gap-2 text-amber-700 font-semibold">
              View Messages →
            </span>
          </Link>

          {/* Settings */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 opacity-50 cursor-not-allowed">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Settings</h2>
            <p className="text-gray-600 mb-4">
              Store hours, contact information, and other settings. (Coming soon)
            </p>
            <span className="inline-flex items-center gap-2 text-gray-400 font-semibold">
              Coming Soon
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
