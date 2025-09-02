// Dock & Go App - Updated
'use client';

import { useState, useEffect } from 'react';

// Service categories for the app
const SERVICE_CATEGORIES = [
  { id: 'marina', name: 'Marinas', color: 'bg-blue-500', icon: '🚤' },
  { id: 'anchorage', name: 'Anchorages', color: 'bg-green-500', icon: '⚓' },
  { id: 'mooring', name: 'Moorings', color: 'bg-yellow-500', icon: '🔗' },
  { id: 'fuel', name: 'Fuel', color: 'bg-red-500', icon: '⛽' },
  { id: 'laundry', name: 'Laundry', color: 'bg-purple-500', icon: '👕' },
  { id: 'medical', name: 'Medical', color: 'bg-pink-500', icon: '  ' },
  { id: 'supermarket', name: 'Supermarket', color: 'bg-orange-500', icon: '🛒' },
  { id: 'restaurant', name: 'Restaurants', color: 'bg-indigo-500', icon: '  ️' },
  { id: 'cafe', name: 'Cafes', color: 'bg-teal-500', icon: '☕' },
  { id: 'repair', name: 'Boat Repair', color: 'bg-gray-500', icon: '🔧' },
];

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Don't render until mounted to prevent hydration issues
  if (!mounted) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-blue-900">Dock & Go</h1>
              <span className="ml-3 text-blue-600 text-lg">Boatie Services Directory</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Categories */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search for ports, anchorages, or services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Service Categories */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Service Categories</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedCategories.includes(category.id)
                      ? `${category.color} text-white border-transparent shadow-lg scale-105`
                      : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="text-sm font-medium">{category.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Directory Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Ports & Services</h2>
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">🚤</div>
                <p className="text-lg">Select categories above to see available ports and services</p>
                <p className="text-sm mt-2">We're building the directory - coming soon!</p>
              </div>
            </div>
          </div>

          {/* Community Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Community Feed</h2>
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-3">💬</div>
                <p className="text-sm">Community posts and updates</p>
                <p className="text-xs mt-1">Sign in to join the conversation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}