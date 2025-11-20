'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="bg-linear-to-r from-black via-gray-950 to-black text-white sticky top-0 z-50 shadow-2xl border-b border-red-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-linear-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center font-bold text-lg shadow-lg group-hover:shadow-red-600/50 transition-all">
              M
            </div>
            <span className="font-bold text-2xl hidden sm:inline bg-linear-to-r from-red-500 to-red-600 bg-clip-text text-transparent">MovieFlix</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="/movies" className="text-gray-300 hover:text-red-500 transition duration-300 font-medium relative group">
              Movies
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/series" className="text-gray-300 hover:text-red-500 transition duration-300 font-medium relative group">
              Series
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/cast" className="text-gray-300 hover:text-red-500 transition duration-300 font-medium relative group">
              Cast
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-6">
            <button className="p-2 rounded-full hover:bg-gray-800/50 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" />
              </svg>
            </button>
            <Link href="/" className="bg-linear-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-6 py-2 rounded-full font-semibold transition transform hover:scale-105 shadow-lg">
              Explore
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800 bg-black/50">
            <Link
              href="/movies"
              className="block px-4 py-2 hover:bg-gray-800/50 rounded text-gray-300 hover:text-red-500 transition"
            >
              Movies
            </Link>
            <Link
              href="/series"
              className="block px-4 py-2 hover:bg-gray-800/50 rounded text-gray-300 hover:text-red-500 transition"
            >
              Series
            </Link>
            <Link
              href="/cast"
              className="block px-4 py-2 hover:bg-gray-800/50 rounded text-gray-300 hover:text-red-500 transition"
            >
              Cast
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
