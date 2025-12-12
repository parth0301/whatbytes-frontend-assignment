// src/app/layout.tsx
import Footer from '@/components/common/Footer';
import Header from '@/components/common/Header';
import type { Metadata } from 'next';
import './globals.css';
// import { CartProvider } from '@/context/CartContext'; // Will be used later

export const metadata: Metadata = {
  title: 'Whatbytes E-Commerce Assignment',
  description: 'Product Listing and Cart Demo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* <CartProvider> // Will be added later */}
          <Header />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <Footer />
        {/* </CartProvider> */}
      </body>
    </html>
  );
}