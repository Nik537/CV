const fs = require('fs');
const path = require('path');

// Generate sample users
function generateSampleUsers(count = 417) {
  const slovenianCities = [
    'Ljubljana', 'Maribor', 'Celje', 'Kranj', 'Koper',
    'Novo mesto', 'Velenje', 'Nova Gorica', 'Ptuj', 'Kamnik'
  ];

  const industries = [
    'Technology', 'Tourism', 'Manufacturing', 'Retail', 'Services',
    'Agriculture', 'Construction', 'Healthcare', 'Education', 'Finance'
  ];

  const firstNames = [
    'Marko', 'Janez', 'Maja', 'Ana', 'Peter', 'Eva', 'Luka', 'Nina',
    'Matej', 'Sara', 'Urban', 'Katja', 'Gregor', 'Tina', 'Miha', 'Anja'
  ];

  const lastNames = [
    'Novak', 'Horvat', 'Kovačič', 'Krajnc', 'Zupančič', 'Potočnik',
    'Kovač', 'Mlakar', 'Kos', 'Vidmar', 'Golob', 'Turk', 'Božič'
  ];

  const users = [];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const city = slovenianCities[Math.floor(Math.random() * slovenianCities.length)];
    const industry = industries[Math.floor(Math.random() * industries.length)];

    users.push({
      id: `user-${i + 1}`,
      name,
      company: `${lastName} ${industry === 'Technology' ? 'Tech' : industry === 'Tourism' ? 'Travel' : 'Group'}`,
      city,
      industry,
      bio: `Entrepreneur in ${industry.toLowerCase()} sector based in ${city}.`,
    });
  }

  return users;
}

// Generate sample restaurants
function generateSampleRestaurants(count = 69) {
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

  const restaurants = [];

  for (let i = 0; i < count; i++) {
    const baseName = restaurantNames[i % restaurantNames.length];
    const city = slovenianCities[i % slovenianCities.length];
    const cuisine = cuisines[Math.floor(Math.random() * cuisines.length)];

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

// Generate sample posts
function generateSamplePosts(users, count = 20) {
  const postTemplates = [
    "Excited to announce our new partnership with {company}! Looking forward to great collaboration.",
    "Just launched our new product line. Thank you to everyone who supported us on this journey!",
    "Attending the business conference in {city} next week. Who else will be there?",
    "Celebrating 5 years in business! Thank you to all our clients and partners.",
    "Looking for talented professionals in {industry}. Please reach out if interested!",
    "Great meeting with potential investors today. The future looks bright! 🚀",
    "Our company is expanding to {city}. Excited for this new chapter!",
    "Just finished an amazing workshop on digital transformation. So many insights!",
    "Proud to share that we've reached 1000 satisfied customers. Thank you all!",
    "Networking is key in business. Always happy to connect with fellow entrepreneurs!",
    "Innovation is at the heart of what we do. Stay tuned for exciting updates!",
    "Grateful for the amazing team we've built. Together we can achieve anything!",
    "Sustainability is not just a buzzword for us - it's how we operate daily.",
    "Looking forward to collaboration opportunities in the {industry} sector.",
    "Just closed a major deal! Hard work pays off. Thanks to the entire team!",
    "Attending a startup pitch event tonight. Love seeing new ideas come to life!",
    "Quality over quantity - that's our motto. Proud of what we've accomplished.",
    "Building a business in Slovenia has been an incredible journey. Love this community!",
    "Coffee meeting with a fellow entrepreneur. Best part of my day!",
    "Hiring is one of the most important things we do. Culture fit matters!",
  ];

  const posts = [];
  const shuffledUsers = [...users].sort(() => Math.random() - 0.5);

  for (let i = 0; i < Math.min(count, shuffledUsers.length); i++) {
    const user = shuffledUsers[i];
    const template = postTemplates[i % postTemplates.length];

    let content = template
      .replace('{company}', users[Math.floor(Math.random() * users.length)].company)
      .replace('{city}', user.city)
      .replace('{industry}', user.industry.toLowerCase());

    const daysAgo = Math.floor(Math.random() * 30);
    const hoursAgo = Math.floor(Math.random() * 24);
    const timestamp = new Date();
    timestamp.setDate(timestamp.getDate() - daysAgo);
    timestamp.setHours(timestamp.getHours() - hoursAgo);

    const likes = Math.floor(Math.random() * 50);
    const commentCount = Math.floor(Math.random() * 4);
    const comments = [];

    for (let j = 0; j < commentCount; j++) {
      const commenter = users[Math.floor(Math.random() * users.length)];
      const commentTemplates = [
        'Great to hear! Congratulations!',
        'This is amazing! Best of luck!',
        'Excited to see where this goes!',
        'Well done! Keep up the great work!',
        'Inspiring! Would love to learn more.',
        'Congratulations on this milestone!',
        'Looking forward to following your journey!',
      ];

      const commentTimestamp = new Date(timestamp);
      commentTimestamp.setHours(commentTimestamp.getHours() + j + 1);

      comments.push({
        id: `comment-${i}-${j}`,
        userId: commenter.id,
        userName: commenter.name,
        content: commentTemplates[Math.floor(Math.random() * commentTemplates.length)],
        timestamp: commentTimestamp.toISOString(),
      });
    }

    posts.push({
      id: `post-${i + 1}`,
      userId: user.id,
      userName: user.name,
      userCompany: user.company,
      content,
      timestamp: timestamp.toISOString(),
      likes,
      comments,
    });
  }

  return posts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// Main execution
console.log('🔄 Generating data...');

const users = generateSampleUsers(417);
console.log(`✅ Generated ${users.length} users`);

const restaurants = generateSampleRestaurants(69);
console.log(`✅ Generated ${restaurants.length} restaurants`);

const posts = generateSamplePosts(users, 20);
console.log(`✅ Generated ${posts.length} posts`);

// Ensure output directory exists
const outputDir = path.join(__dirname, '..', 'public', 'data');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write to JSON files
fs.writeFileSync(
  path.join(outputDir, 'users.json'),
  JSON.stringify(users, null, 2)
);

fs.writeFileSync(
  path.join(outputDir, 'restaurants.json'),
  JSON.stringify(restaurants, null, 2)
);

fs.writeFileSync(
  path.join(outputDir, 'posts.json'),
  JSON.stringify(posts, null, 2)
);

console.log('✅ Data generation complete!');
console.log(`   - ${users.length} users written to public/data/users.json`);
console.log(`   - ${restaurants.length} restaurants written to public/data/restaurants.json`);
console.log(`   - ${posts.length} posts written to public/data/posts.json`);
