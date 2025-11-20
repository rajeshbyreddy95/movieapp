# MovieFlix - Modern Movie Streaming App

A beautiful, responsive Next.js movie streaming application with authentication, JWT tokens, and a 7-day session management system. Built with TypeScript, Tailwind CSS, and integrated with The Movie Database (TMDB) API.

## Features

### 🎬 Content
- **Trending Movies Carousel** - Automatic slideshow of trending content
- **Top 10 Movies** - Curated list of top-rated films
- **Popular TV Series** - Browse trending television shows
- **Popular Cast** - Discover popular actors and crew members
- **Upcoming Movies** - See what's coming soon

### 🔐 Features
- **Beautiful Hero Banners** - Stunning carousel with trending content
- **Multi-Section Layout** - Organized content discovery with multiple carousels
- **Fast Performance** - Optimized Next.js with server-side rendering
- **Search & Discovery** - Full-text search with pagination

### 🎥 Movie Details
- **Full Movie Information** - Title, overview, ratings, release date
- **Cast & Crew** - Display movie actors and their characters
- **Trailers** - Watch official movie trailers embedded from YouTube
- **Budget & Revenue** - View financial information
- **Genres** - Filter by movie genres
- **Vote Ratings** - Community ratings and vote counts

### 📺 Series Details
- **Series Information** - Complete series metadata
- **Episode Count** - View season and episode information
- **Cast Information** - Series cast and character details
- **Trailers** - Embedded series trailers

### 🔍 Discovery
- **Search Movies** - Full-text search with pagination
- **Search Series** - Find TV shows by title
- **Search Cast** - Discover actors and crew members
- **Pagination** - Browse through multiple pages of results

### 📱 Responsive Design
- **Mobile First** - Optimized for all screen sizes
- **Tablet Support** - Perfect layout on tablets
- **Desktop Experience** - Full feature experience on larger screens

## Getting Started

### Prerequisites
- Node.js 18+
- npm package manager

### Installation

Clone and install dependencies:

```bash
git clone <your-repo-url>
cd movieapp
npm install
```

**Development Mode:**
```bash
npm run dev
```

**Build for Production:**
```bash
npm run build
```

**Start Production Server:**
```bash
npm run start
```

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API Client**: Axios
- **Authentication**: JWT with jsonwebtoken
- **Notifications**: react-hot-toast
- **Carousel**: Swiper

## Project Structure

```
src/
├── app/              # Pages and API routes
├── components/       # Reusable components
├── lib/             # Utilities and services
├── store/           # Zustand stores
└── types/           # TypeScript types
```

## Features Implemented

### Home Page
- ✅ Trending movies carousel banner (compact hero)
- ✅ Top 10 movies grid section
- ✅ Top rated movies carousel
- ✅ Popular series grid section
- ✅ Trending series carousel
- ✅ Popular movies grid section
- ✅ Upcoming movies carousel
- ✅ Popular cast grid section
- ✅ Footer with branding

### Navbar
- ✅ Stylish gradient background
- ✅ Animated underline menu links
- ✅ Search icon button
- ✅ "Explore" CTA button
- ✅ Responsive mobile menu

### Movie Details
- ✅ Full movie information
- ✅ Cast and crew with clickable profiles
- ✅ YouTube trailers embedded
- ✅ Budget and revenue information
- ✅ Genres and ratings badges
- ✅ Responsive hero layout

### Series Details
- ✅ Series metadata and information
- ✅ Season and episode count
- ✅ Cast information with profile links
- ✅ Embedded trailers
- ✅ Ratings and genres

### Cast Profiles
- ✅ Full cast profile pages
- ✅ Biography and quick facts
- ✅ Filmography grid with character names
- ✅ Clickable film cards

### Browse Pages
- ✅ Movies listing with search and pagination
- ✅ Series listing with search and pagination
- ✅ Cast listing with search and pagination

## API Integration

- ✅ TMDB API v3 for all movie, series, and cast data
- ✅ Trending, popular, top-rated content endpoints
- ✅ Search functionality across all content types
- ✅ Full movie/series details with credits and videos
- ✅ Cast profile information and filmography

## Session Management

- Fast and responsive UI
- Server-side rendering with Next.js
- Image optimization with Next Image component
- LocalStorage caching for API responses

## Performance Features

- Lazy loading for images and components
- Optimized carousels with Swiper
- Efficient pagination
- Smooth animations and transitions

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
