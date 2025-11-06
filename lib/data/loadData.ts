import { User, Restaurant, Post } from '../types';
import usersData from '@/public/data/users.json';
import restaurantsData from '@/public/data/restaurants.json';
import postsData from '@/public/data/posts.json';

export function getUsers(): User[] {
  return usersData as User[];
}

export function getRestaurants(): Restaurant[] {
  return restaurantsData as Restaurant[];
}

export function getPosts(): Post[] {
  return (postsData as any[]).map(post => ({
    ...post,
    timestamp: new Date(post.timestamp),
    comments: post.comments.map((comment: any) => ({
      ...comment,
      timestamp: new Date(comment.timestamp),
    })),
  }));
}

export function getUserById(id: string): User | undefined {
  return getUsers().find(user => user.id === id);
}

export function getRestaurantById(id: string): Restaurant | undefined {
  return getRestaurants().find(restaurant => restaurant.id === id);
}

export function getUsersByCity(city: string): User[] {
  return getUsers().filter(user => user.city === city);
}

export function getUsersByIndustry(industry: string): User[] {
  return getUsers().filter(user => user.industry === industry);
}

export function getRestaurantsByCity(city: string): Restaurant[] {
  return getRestaurants().filter(restaurant => restaurant.city === city);
}

export function searchUsers(query: string): User[] {
  const lowerQuery = query.toLowerCase();
  return getUsers().filter(user =>
    user.name.toLowerCase().includes(lowerQuery) ||
    user.company.toLowerCase().includes(lowerQuery) ||
    user.city.toLowerCase().includes(lowerQuery) ||
    user.industry.toLowerCase().includes(lowerQuery)
  );
}
