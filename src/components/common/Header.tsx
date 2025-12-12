// src/components/common/Header.tsx
'use client';

import { Search, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';

// Using a placeholder for CartCount
// In a later step, we will hook this up to the Cart Context
const CartIcon = ({ count = 0 }: { count: number }) => (
  <Link href="/cart" className="relative p-2 hover:opacity-80 transition">
    <ShoppingCart className="w-6 h-6 text-white" />
    {count > 0 && (
      <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
        {count}
      </span>
    )}
  </Link>
);

export default function Header() {
  // const { totalItems } = useCart(); // Will be used later

  return (
    <header className="bg-blue-600 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-white text-2xl font-bold">
          <Link href="/">Logo</Link>
        </div>

        {/* Search Bar */}
        <div className="flex-grow max-w-xl mx-8 hidden md:block">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full py-2 pl-10 pr-4 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Cart and Profile */}
        <div className="flex items-center space-x-4">
          <div className="md:hidden">
            <Search className="w-6 h-6 text-white" />
          </div>
          {/* Using 0 as placeholder count for now */}
          <CartIcon count={0} /> 
          <User className="w-6 h-6 text-white cursor-pointer hover:opacity-80 transition hidden sm:block" />
        </div>
      </div>
    </header>
  );
}