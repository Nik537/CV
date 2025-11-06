# Podjetnik Connect - Frontend Demo

A **frontend-only** networking platform showcasing **417 Slovenian entrepreneurs** and **69 business restaurants** using static data and no backend.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900)

## 🎯 Project Overview

This demo application provides a complete networking platform experience built entirely on the frontend. It demonstrates modern web development practices with Next.js 15, TypeScript, and Tailwind CSS, featuring interactive maps, real-time search, and mock social interactions.

### Key Features

- ✅ **Browse 417 Entrepreneurs** - Searchable directory with filters
- ✅ **Interactive Restaurant Map** - 69 locations mapped with Leaflet
- ✅ **Community Feed** - ~20 sample posts with likes & comments
- ✅ **Mock Interactions** - Session-based state (resets on refresh)
- ✅ **No Backend Required** - Pure frontend demo
- ✅ **Guest Browsing** - No authentication needed
- ✅ **Responsive Design** - Mobile-friendly interface

## 🏗️ Tech Stack

- **Framework:** Next.js 16.0 (App Router)
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS 4.1
- **State Management:** Zustand 5.0
- **Maps:** Leaflet 1.9 + React Leaflet 5.0
- **Icons:** Lucide React
- **Date Formatting:** date-fns 4.1

## 📁 Project Structure

```
/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Landing page with stats
│   ├── dashboard/page.tsx        # Community feed
│   ├── people/page.tsx           # Entrepreneur directory
│   ├── restaurants/page.tsx      # Restaurant map & list
│   └── profile/[id]/page.tsx     # User profile pages
├── components/
│   ├── demo/DemoWarning.tsx      # Demo mode banner
│   ├── dashboard/PostsFeed.tsx   # Posts with interactions
│   ├── people/
│   │   ├── PeopleGrid.tsx        # User card grid
│   │   └── SearchFilters.tsx     # Search & filter UI
│   ├── restaurants/
│   │   └── RestaurantMap.tsx     # Leaflet map component
│   └── layout/Header.tsx         # Navigation header
├── lib/
│   ├── types.ts                  # TypeScript interfaces
│   ├── data/loadData.ts          # Data loading utilities
│   ├── stores/useDemoStore.ts    # Zustand state management
│   └── parsers/
│       ├── parseCSV.ts           # CSV parser for users
│       ├── parseMarkdown.ts      # Markdown parser for restaurants
│       └── generatePosts.ts      # Post generator
├── public/data/                  # Static JSON data
│   ├── users.json                # 417 entrepreneurs
│   ├── restaurants.json          # 69 restaurants
│   └── posts.json                # 20 sample posts
└── scripts/
    └── generate-data.js          # Data generation script
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd CV
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Generate sample data:**
   ```bash
   node scripts/generate-data.js
   ```
   This creates 417 users, 69 restaurants, and 20 posts in `public/data/`

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## 📊 Data Sources

### Option 1: Sample Data (Default)
The project includes a data generator that creates realistic sample data:
- 417 entrepreneurs with Slovenian names, cities, and industries
- 69 restaurants across 10 Slovenian cities
- 20 community posts with likes and comments

### Option 2: Real Data (Optional)
To use real data, place these files in the project root:
- `Prijavljeni.csv` - CSV with user data (columns: name, company, city, industry)
- `gostilne.md` - Markdown with restaurant data

Then run:
```bash
npx ts-node scripts/prepare-data.ts
```

The parsers will automatically detect and process your files.

## 🎨 Key Pages

### 1. Landing Page (`/`)
- Statistics overview (users, restaurants, posts)
- Feature highlights
- Call-to-action buttons

### 2. Dashboard (`/dashboard`)
- Community posts feed with likes and comments
- Quick stats sidebar
- Top cities and industries

### 3. People Directory (`/people`)
- Grid view of all entrepreneurs
- Search by name, company, city, or industry
- Filter by city and industry
- Responsive card layout

### 4. Restaurant Map (`/restaurants`)
- Interactive Leaflet map of Slovenia
- Filter by city and cuisine
- Clickable markers with restaurant details
- List view below map

### 5. User Profiles (`/profile/[id]`)
- User details and bio
- Industry and location information
- User's posts and activity

## 💡 Features in Detail

### State Management
- **Zustand store** manages session state for likes and comments
- State resets on page refresh (intentional for demo)
- No persistence layer required

### Interactive Components
- **Like posts**: Toggle heart icon, increment/decrement count
- **Add comments**: Write and submit comments to posts
- **Search & Filter**: Real-time filtering of users and restaurants
- **Map interactions**: Click markers for restaurant details

### Responsive Design
- Mobile-first approach
- Tailwind CSS breakpoints
- Collapsible navigation on mobile
- Touch-friendly interfaces

## 🔧 Configuration

### Tailwind CSS
Configured in `tailwind.config.ts` with custom colors and utilities.

### TypeScript
Strict mode enabled with path aliases (`@/*`) configured in `tsconfig.json`.

### Next.js
- App Router for file-based routing
- Server and client components optimized
- Static generation for most pages
- Dynamic routes for user profiles

## 📝 Development Notes

### Adding New Users
Edit `lib/parsers/parseCSV.ts` and regenerate data:
```bash
node scripts/generate-data.js
```

### Adding New Restaurants
Edit `lib/parsers/parseMarkdown.ts` and regenerate data.

### Customizing Posts
Edit `lib/parsers/generatePosts.ts` to modify post templates and content.

### Styling
All components use Tailwind CSS. Global styles in `app/globals.css`.

## 🎯 Demo Limitations

This is a **frontend-only demo** with intentional limitations:

- ❌ No database or backend API
- ❌ No real authentication or user accounts
- ❌ No data persistence (resets on refresh)
- ❌ No real-time updates or WebSocket connections
- ❌ No file uploads or media storage
- ❌ No email notifications
- ✅ Perfect for showcasing UI/UX and frontend capabilities

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
```
Deploy to Vercel with one click or via CLI:
```bash
npx vercel
```

### Other Platforms
Compatible with any static hosting service:
- Netlify
- AWS S3 + CloudFront
- GitHub Pages (with Next.js export)

## 📦 Build Output

The build creates:
- Optimized static pages
- Client-side bundles
- Server-side rendering capabilities
- Automatic code splitting

## 🤝 Contributing

This is a demo project. Feel free to fork and customize for your needs.

## 📄 License

ISC License

## 🙋 Support

For questions or issues, please refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Leaflet Documentation](https://leafletjs.com/)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
