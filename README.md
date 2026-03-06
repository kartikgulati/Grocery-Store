# Glogowski Euro Food Ltd - Website

A modern, mobile-first e-commerce informational website for a local European grocery store built with Next.js 15, TypeScript, Tailwind CSS, Prisma ORM, and NextAuth authentication.

## Features

### Public Features
- **Home Page** with hero section, new arrivals, Facebook feed, Google Reviews integration, and featured categories
- **Bakery Catalog** - Browse and filter bakery items with detailed product pages
- **Meat Page** - Information about premium meat offerings
- **Special Grocery** - Specialty imported products directory
- **Menu Page** - Deli counter and ready-to-eat options
- **About Us** - Store story, values, and offerings
- **Contact Page** - Contact form with message storage
- **Quote System** - Request quotes for items, bulk orders, or custom requests
- **Responsive Design** - Fully mobile-optimized experience
- **SEO Optimized** - Meta tags, Open Graph, sitemap.xml, robots.txt

### Admin Features (Protected)
- **Admin Dashboard** - Overview of store metrics
- **Bakery Item Management** - Full CRUD operations for bakery products
- **Admin Login** - Secure credentials-based authentication
- **Quote Management** - View and track customer quote requests (Coming soon)
- **Message Management** - Review customer contact form submissions (Coming soon)

### Database
- **PostgreSQL** via Prisma ORM
- **User Management** - Admin accounts
- **Products** - Bakery items with images, pricing, tags, allergen info
- **Quote Requests** - Customer quote requests with item details
- **Contact Messages** - Customer inquiries

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui ready (Lucide icons integrated)
- **Authentication**: NextAuth (Credentials provider)
- **Database**: PostgreSQL with Prisma ORM
- **Image Handling**: Next.js Image component (ready for Cloudinary)
- **SEO**: Next.js metadata API, sitemap, robots.txt

## Quick Start

### 1. Clone and Install

```bash
cd /Users/kartikgulati/Projects/eurofoods
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
# Database (required)
DATABASE_URL="postgresql://user:password@localhost:5432/eurofoods"

# NextAuth
NEXTAUTH_SECRET="your-random-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Admin Credentials
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="admin123"

# Facebook
FACEBOOK_PAGE_URL="https://www.facebook.com/your-page"

# Optional: Google Places API
GOOGLE_PLACES_API_KEY=""
GOOGLE_PLACE_ID=""

# Optional: Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=""
```

### 3. Database Setup

```bash
# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed

# View/edit data (optional)
npm run db:studio
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Project Structure

```
eurofoods/
├── src/
│   ├── app/
│   │   ├── (public pages)
│   │   │   ├── page.tsx (Home)
│   │   │   ├── bakery/
│   │   │   ├── meat/
│   │   │   ├── special-grocery/
│   │   │   ├── menu/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   └── quote/
│   │   ├── admin/
│   │   │   ├── login/ (public)
│   │   │   ├── page.tsx (dashboard, protected)
│   │   │   └── bakery/ (CRUD, protected)
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── bakery/
│   │   │   ├── quotes/
│   │   │   └── contact/
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── home/
│   │   ├── bakery/
│   │   ├── quote/
│   │   ├── contact/
│   │   └── admin/
│   ├── lib/
│   │   ├── prisma.ts
│   │   └── utils.ts
│   ├── auth.config.ts
│   └── auth.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── .env.example
├── package.json
└── README.md
```

## Customization

### Update Store Information
Edit files to update:
- **Address**: `src/components/Footer.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`
- **Phone**: Same files
- **Hours**: `src/app/page.tsx`, Footer
- **Facebook URL**: `.env.local` `FACEBOOK_PAGE_URL`

### Admin Login
- Default: email from `ADMIN_EMAIL`, password from `ADMIN_PASSWORD` in `.env.local`
- Change at `/admin/login`

## Building for Production

```bash
npm run build
npm run start
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

## TODOs

- [ ] Implement email notifications
- [ ] Admin quote/message management pages
- [ ] Cloudinary integration
- [ ] Live Google Reviews API
- [ ] Inventory management
- [ ] Advanced analytics

## Support

For questions or issues, refer to:
- Next.js: https://nextjs.org/docs
- Prisma: https://prisma.io/docs
- NextAuth: https://next-auth.js.org


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Grocery-Store
