'use client';

import Link from 'next/link';
import { User } from '@/lib/types';
import { MapPin, Building } from 'lucide-react';

interface PeopleGridProps {
  users: User[];
}

export default function PeopleGrid({ users }: PeopleGridProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No users found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <Link
          key={user.id}
          href={`/profile/${user.id}`}
          className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          {/* Avatar */}
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-semibold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>

          {/* User Info */}
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{user.name}</h3>
            <div className="flex items-center justify-center text-gray-600 text-sm mb-2">
              <Building className="h-4 w-4 mr-1" />
              <span>{user.company}</span>
            </div>
          </div>

          {/* Meta Info */}
          <div className="space-y-2 pt-4 border-t border-gray-100">
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-2 text-gray-400" />
              <span>{user.city}</span>
            </div>
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
              {user.industry}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
