import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClientSessionProvider } from "@/components/ClientSessionProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),
  title: {
    default: "Glogowski Euro Food Ltd | European Groceries & Bakery",
    template: "%s | Glogowski Euro Food",
  },
  description:
    "Premium European groceries, fresh bakery, and specialty meats. Local convenience store with imported products, new arrivals weekly.",
  keywords: [
    "European groceries",
    "bakery",
    "fresh meat",
    "specialty food",
    "imports",
    "local store",
  ],
  authors: [{ name: "Glogowski Euro Food Ltd" }],
  creator: "Glogowski Euro Food Ltd",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXTAUTH_URL || "http://localhost:3000",
    title: "Glogowski Euro Food Ltd | European Groceries & Bakery",
    description:
      "Premium European groceries, fresh bakery, and specialty meats.",
    siteName: "Glogowski Euro Food",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white">
        <ClientSessionProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ClientSessionProvider>
      </body>
    </html>
  );
}
