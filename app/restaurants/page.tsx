'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { getRestaurants } from '@/lib/data/loadData';
import { MapPin, Filter } from 'lucide-react';

const RestaurantMap = dynamic(
  () => import('@/components/restaurants/RestaurantMap'),
  {
    ssr: false,
    loading: () => (
      <div className="h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-500">Loading map...</p>
        </div>
      </div>
    )
  }
);

export default function RestaurantsPage() {
  const allRestaurants = getRestaurants();
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');

  // Get unique cities and cuisines
  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(allRestaurants.map((r) => r.city)));
    return uniqueCities.sort();
  }, [allRestaurants]);

  const cuisines = useMemo(() => {
    const uniqueCuisines = Array.from(
      new Set(allRestaurants.map((r) => r.cuisine).filter(Boolean))
    ) as string[];
    return uniqueCuisines.sort();
  }, [allRestaurants]);

  // Filter restaurants
  const filteredRestaurants = useMemo(() => {
    let filtered = allRestaurants;

    if (selectedCity) {
      filtered = filtered.filter((r) => r.city === selectedCity);
    }

    if (selectedCuisine) {
      filtered = filtered.filter((r) => r.cuisine === selectedCuisine);
    }

    return filtered;
  }, [allRestaurants, selectedCity, selectedCuisine]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Restaurants</h1>
        <p className="text-gray-600">
          Explore {allRestaurants.length} business-friendly restaurants across Slovenia
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center mb-4">
          <Filter className="h-5 w-5 text-gray-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</label>
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Cuisines</option>
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold">{filteredRestaurants.length}</span> restaurant
            {filteredRestaurants.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Map */}
      <RestaurantMap restaurants={filteredRestaurants} />

      {/* Restaurant List */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRestaurants.map((restaurant) => (
          <div key={restaurant.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start mb-3">
              <MapPin className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1">
                  {restaurant.name}
                </h3>
                <p className="text-sm text-gray-600">{restaurant.address}</p>
              </div>
            </div>

            {restaurant.cuisine && (
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                  {restaurant.cuisine}
                </span>
              </div>
            )}

            {restaurant.description && (
              <p className="text-sm text-gray-700 mt-3 pt-3 border-t border-gray-100">
                {restaurant.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
