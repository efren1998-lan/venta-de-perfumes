import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import PageTransition from "@/components/PageTransition";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import { seedDatabaseIfNeeded } from "@/lib/seed";

export const metadata: Metadata = {
  title: "L'Essence | Fragancias de Lujo",
  description: "Descubre la más fina colección de fragancias de lujo artesanales.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await seedDatabaseIfNeeded();

  return (
    <html lang="es">
      <body className="antialiased selection:bg-gold-base/30 selection:text-gold-light min-h-screen flex flex-col">
        <AnnouncementBar />
        <Navbar />
        <CartDrawer />
        <main className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}

