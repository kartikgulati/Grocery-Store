import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export default async function AdminLoginPage() {
  const session = await auth();

  // If already logged in, redirect to admin dashboard
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[#004c89] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Admin Login
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Glogowski Euro Food
          </p>

          <AdminLoginForm />

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>For security, only authorized staff may login.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
