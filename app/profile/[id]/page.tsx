import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getUserById, getPosts } from '@/lib/data/loadData';
import { MapPin, Building, Mail, Phone, ArrowLeft } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ProfilePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { id } = await params;
  const user = getUserById(id);

  if (!user) {
    notFound();
  }

  // Get user's posts
  const allPosts = getPosts();
  const userPosts = allPosts.filter((post) => post.userId === user.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/people"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to People
        </Link>

        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-start">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-5xl font-semibold mb-6 md:mb-0 md:mr-8">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>

              <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6 mb-4">
                <div className="flex items-center justify-center md:justify-start text-gray-600">
                  <Building className="h-5 w-5 mr-2" />
                  <span>{user.company}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start text-gray-600">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{user.city}</span>
                </div>
              </div>

              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  {user.industry}
                </span>
              </div>

              {user.bio && (
                <p className="text-gray-700 mb-4 max-w-2xl">{user.bio}</p>
              )}

              {/* Contact Info */}
              {(user.email || user.phone) && (
                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6 pt-4 border-t border-gray-100">
                  {user.email && (
                    <div className="flex items-center justify-center md:justify-start text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      <a
                        href={`mailto:${user.email}`}
                        className="text-blue-600 hover:underline"
                      >
                        {user.email}
                      </a>
                    </div>
                  )}
                  {user.phone && (
                    <div className="flex items-center justify-center md:justify-start text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      <a
                        href={`tel:${user.phone}`}
                        className="text-blue-600 hover:underline"
                      >
                        {user.phone}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* User's Posts */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Posts by {user.name.split(' ')[0]}
          </h2>

          {userPosts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No posts yet.</p>
          ) : (
            <div className="space-y-6">
              {userPosts.map((post) => (
                <div key={post.id} className="pb-6 border-b border-gray-100 last:border-0">
                  <p className="text-sm text-gray-500 mb-2">
                    {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}
                  </p>
                  <p className="text-gray-800 mb-3 whitespace-pre-wrap">{post.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{post.likes} likes</span>
                    <span>{post.comments.length} comments</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
