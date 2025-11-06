import Link from 'next/link';
import { Users, MapPin, FileText, ArrowRight } from 'lucide-react';
import { getUsers, getRestaurants, getPosts } from '@/lib/data/loadData';

export default function Home() {
  const users = getUsers();
  const restaurants = getRestaurants();
  const posts = getPosts();

  const stats = [
    {
      label: 'Entrepreneurs',
      value: users.length,
      icon: Users,
      description: 'Slovenian business professionals',
      link: '/people',
    },
    {
      label: 'Business Restaurants',
      value: restaurants.length,
      icon: MapPin,
      description: 'Meeting locations across Slovenia',
      link: '/restaurants',
    },
    {
      label: 'Recent Posts',
      value: posts.length,
      icon: FileText,
      description: 'Latest updates from the community',
      link: '/dashboard',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Podjetnik Connect
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A networking platform connecting Slovenian entrepreneurs and showcasing
            the best business meeting locations across the country.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Explore Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.label}
                href={stat.link}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="h-10 w-10 text-blue-600" />
                  <span className="text-4xl font-bold text-gray-900">
                    {stat.value}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {stat.label}
                </h3>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </Link>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Browse Entrepreneurs
              </h3>
              <p className="text-gray-600">
                Discover {users.length} entrepreneurs across various industries and cities
                in Slovenia. Search and filter by industry, location, and more.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Explore Restaurants
              </h3>
              <p className="text-gray-600">
                Find the perfect meeting spot from {restaurants.length} business-friendly
                restaurants mapped across Slovenia.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                View Community Posts
              </h3>
              <p className="text-gray-600">
                Stay updated with the latest news, announcements, and insights from
                the entrepreneurial community.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Demo Mode
              </h3>
              <p className="text-gray-600">
                This is a frontend-only demo with no backend. All data is static and
                interactions reset on page refresh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
