import { writeFileSync, existsSync } from 'fs';
import path from 'path';
import { parseUsersCSV, generateSampleUsers } from '../lib/parsers/parseCSV.js';
import { parseRestaurantsMarkdown, generateSampleRestaurants } from '../lib/parsers/parseMarkdown.js';
import { generateSamplePosts } from '../lib/parsers/generatePosts.js';

const CSV_PATH = path.join(process.cwd(), 'Prijavljeni.csv');
const MARKDOWN_PATH = path.join(process.cwd(), 'gostilne.md');
const OUTPUT_DIR = path.join(process.cwd(), 'public', 'data');

function prepareData() {
  console.log('🔄 Preparing data...');

  // Parse or generate users data
  let users;
  if (existsSync(CSV_PATH)) {
    console.log('📊 Parsing users from CSV...');
    users = parseUsersCSV(CSV_PATH);
    console.log(`✅ Parsed ${users.length} users from CSV`);
  } else {
    console.log('⚠️  CSV not found, generating sample users...');
    users = generateSampleUsers(417);
    console.log(`✅ Generated ${users.length} sample users`);
  }

  // Parse or generate restaurants data
  let restaurants;
  if (existsSync(MARKDOWN_PATH)) {
    console.log('📊 Parsing restaurants from Markdown...');
    restaurants = parseRestaurantsMarkdown(MARKDOWN_PATH);
    console.log(`✅ Parsed ${restaurants.length} restaurants from Markdown`);
  } else {
    console.log('⚠️  Markdown not found, generating sample restaurants...');
    restaurants = generateSampleRestaurants(69);
    console.log(`✅ Generated ${restaurants.length} sample restaurants`);
  }

  // Generate posts
  console.log('📝 Generating sample posts...');
  const posts = generateSamplePosts(users, 20);
  console.log(`✅ Generated ${posts.length} sample posts`);

  // Write to JSON files
  writeFileSync(
    path.join(OUTPUT_DIR, 'users.json'),
    JSON.stringify(users, null, 2)
  );
  writeFileSync(
    path.join(OUTPUT_DIR, 'restaurants.json'),
    JSON.stringify(restaurants, null, 2)
  );
  writeFileSync(
    path.join(OUTPUT_DIR, 'posts.json'),
    JSON.stringify(posts, null, 2)
  );

  console.log('✅ Data preparation complete!');
  console.log(`   - ${users.length} users written to public/data/users.json`);
  console.log(`   - ${restaurants.length} restaurants written to public/data/restaurants.json`);
  console.log(`   - ${posts.length} posts written to public/data/posts.json`);
}

prepareData();
