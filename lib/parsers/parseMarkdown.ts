import { Restaurant } from '../types.js';
import { readFileSync } from 'fs';

export function parseRestaurantsMarkdown(filePath: string): Restaurant[] {
  try {
    const fileContent = readFileSync(filePath, 'utf-8');
    const restaurants: Restaurant[] = [];

    // Parse markdown format - looking for patterns like:
    // ## Restaurant Name
    // Address: ...
    // Coordinates: lat, lng

    const lines = fileContent.split('\n');
    let currentRestaurant: Partial<Restaurant> | null = null;
    let restaurantIndex = 0;

    for (const line of lines) {
      const trimmedLine = line.trim();

      // Restaurant name (heading)
      if (trimmedLine.startsWith('##')) {
        if (currentRestaurant && currentRestaurant.name) {
          restaurants.push(currentRestaurant as Restaurant);
        }
        restaurantIndex++;
        currentRestaurant = {
          id: `restaurant-${restaurantIndex}`,
          name: trimmedLine.replace(/^##\s*/, ''),
          address: '',
          city: '',
          lat: 0,
          lng: 0,
        };
      }

      // Address
      if (currentRestaurant && trimmedLine.toLowerCase().includes('address:')) {
        currentRestaurant.address = trimmedLine.split(':')[1]?.trim() || '';
      }

      // City
      if (currentRestaurant && trimmedLine.toLowerCase().includes('city:')) {
        currentRestaurant.city = trimmedLine.split(':')[1]?.trim() || '';
      }

      // Coordinates
      if (currentRestaurant && (trimmedLine.toLowerCase().includes('coordinates:') || trimmedLine.toLowerCase().includes('coord:'))) {
        const coordString = trimmedLine.split(':')[1]?.trim() || '';
        const coords = coordString.split(',').map(c => parseFloat(c.trim()));
        if (coords.length >= 2) {
          currentRestaurant.lat = coords[0];
          currentRestaurant.lng = coords[1];
        }
      }

      // Cuisine
      if (currentRestaurant && trimmedLine.toLowerCase().includes('cuisine:')) {
        currentRestaurant.cuisine = trimmedLine.split(':')[1]?.trim() || '';
      }

      // Description
      if (currentRestaurant && trimmedLine.toLowerCase().includes('description:')) {
        currentRestaurant.description = trimmedLine.split(':')[1]?.trim() || '';
      }
    }

    // Add last restaurant
    if (currentRestaurant && currentRestaurant.name) {
      restaurants.push(currentRestaurant as Restaurant);
    }

    return restaurants.filter(r => r.lat !== 0 && r.lng !== 0);
  } catch (error) {
    console.error('Error parsing markdown:', error);
    return [];
  }
}

// Generate sample restaurants data
export function generateSampleRestaurants(count: number = 69): Restaurant[] {
  const restaurantNames = [
    'Gostilna Pri Kovaču', 'Restavracija Stari Grad', 'Gostilna Lectar',
    'Gostišče Krušič', 'Restavracija Topli Val', 'Gostilna Sokol',
    'Pri Planincu', 'Gostilna Murka', 'Restavracija Grad', 'Gostišče Žolnir',
    'Gostilna Dela', 'Pri Matetu', 'Gostilna Rupa', 'Restavracija Sonce'
  ];

  const slovenianCities = [
    { name: 'Ljubljana', lat: 46.0569, lng: 14.5058 },
    { name: 'Maribor', lat: 46.5547, lng: 15.6467 },
    { name: 'Celje', lat: 46.2396, lng: 15.2677 },
    { name: 'Kranj', lat: 46.2389, lng: 14.3583 },
    { name: 'Koper', lat: 45.5481, lng: 13.7301 },
    { name: 'Novo mesto', lat: 45.8033, lng: 15.1683 },
    { name: 'Velenje', lat: 46.3594, lng: 15.1114 },
    { name: 'Nova Gorica', lat: 45.9556, lng: 13.6475 },
    { name: 'Ptuj', lat: 46.4203, lng: 15.8697 },
    { name: 'Kamnik', lat: 46.2258, lng: 14.6097 },
  ];

  const cuisines = [
    'Traditional Slovenian', 'Mediterranean', 'Italian', 'Modern European',
    'Grill & Steakhouse', 'Seafood', 'Farm-to-table'
  ];

  const restaurants: Restaurant[] = [];

  for (let i = 0; i < count; i++) {
    const baseName = restaurantNames[i % restaurantNames.length];
    const city = slovenianCities[i % slovenianCities.length];
    const cuisine = cuisines[Math.floor(Math.random() * cuisines.length)];

    // Add some random offset to coordinates for variety
    const latOffset = (Math.random() - 0.5) * 0.1;
    const lngOffset = (Math.random() - 0.5) * 0.1;

    restaurants.push({
      id: `restaurant-${i + 1}`,
      name: i < restaurantNames.length ? baseName : `${baseName} ${Math.floor(i / restaurantNames.length) + 1}`,
      address: `Ulica ${Math.floor(Math.random() * 100) + 1}, ${city.name}`,
      city: city.name,
      lat: city.lat + latOffset,
      lng: city.lng + lngOffset,
      cuisine,
      description: `Authentic ${cuisine.toLowerCase()} restaurant in the heart of ${city.name}.`,
    });
  }

  return restaurants;
}
