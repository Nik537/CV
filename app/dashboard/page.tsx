import PostsFeed from '@/components/dashboard/PostsFeed';
import { getUsers, getRestaurants } from '@/lib/data/loadData';
import { Users, MapPin, Building } from 'lucide-react';

export default function DashboardPage() {
  const users = getUsers();
  const restaurants = getRestaurants();

  // Get top cities by user count
  const cityCounts = users.reduce((acc, user) => {
    acc[user.city] = (acc[user.city] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCities = Object.entries(cityCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Get industry distribution
  const industryCounts = users.reduce((acc, user) => {
    acc[user.industry] = (acc[user.industry] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topIndustries = Object.entries(industryCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed - 2 columns */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Community Feed</h1>
          <PostsFeed />
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-gray-600">Total Users</span>
                </div>
                <span className="font-bold text-gray-900">{users.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-600">Restaurants</span>
                </div>
                <span className="font-bold text-gray-900">{restaurants.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Building className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="text-gray-600">Industries</span>
                </div>
                <span className="font-bold text-gray-900">{Object.keys(industryCounts).length}</span>
              </div>
            </div>
          </div>

          {/* Top Cities */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Cities</h2>
            <div className="space-y-3">
              {topCities.map(([city, count]) => (
                <div key={city} className="flex items-center justify-between">
                  <span className="text-gray-700">{city}</span>
                  <span className="text-sm font-semibold text-blue-600">{count} users</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Industries */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Industries</h2>
            <div className="space-y-3">
              {topIndustries.map(([industry, count]) => (
                <div key={industry} className="flex items-center justify-between">
                  <span className="text-gray-700">{industry}</span>
                  <span className="text-sm font-semibold text-blue-600">{count} users</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
