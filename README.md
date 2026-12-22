# 🌟 Velvet - Luxury POS & Loyalty Platform

**A sophisticated point-of-sale and customer loyalty system designed specifically for premium nightlife venues.**

![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black) ![React](https://img.shields.io/badge/React-19.1.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/AbdulRehmanMehar/Velvet-POS---Luxury-Nightlife-Point-of-Sale-Loyalty-Platform-POC.git
cd Velvet-POS---Luxury-Nightlife-Point-of-Sale-Loyalty-Platform-POC

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

# 4. Open your browser
# Navigate to http://localhost:3000
```

That's it! The app uses mock data, so no database or environment setup is needed for the POC.

---

## 🎯 What This POC Demonstrates

Velvet is a complete point-of-sale and customer loyalty platform built for nightlife venues. This POC shows all core features working together:

### ✨ Features

#### 🛒 POS System (`/pos`)
- Customer search with autocomplete
- Product catalog with emoji icons (Cocktails, Bottles, Champagne, Beer, VIP Services)
- Real-time shopping cart with quantity management
- Automatic tax calculation (10%)
- Loyalty points calculation (1 point per $1)
- Smooth checkout flow with success animations

#### 📊 Dashboard (`/dashboard`)
- Today's revenue, orders, and customer metrics
- Recent order history
- Top loyalty members leaderboard
- Venue information display
- Quick navigation between sections

#### 🏆 Customer Loyalty
- Customer profiles with points, visits, and spending history
- Quick customer lookup (search by name, phone, or email)
- Points earned shown during checkout
- 4 demo customers to test with

---

## 🎬 Demo Walkthrough

### Try the Complete Flow

1. **Start at Home** - Go to `http://localhost:3000` and explore the landing page
2. **Open POS** - Click "Try POS System" or navigate to `/pos`
3. **Search Customer** - Type "Marcus" and select "Marcus Chen" (2,850 points)
4. **Add Items** - Click on "Velvet Martini" ($18) and "Dom Pérignon" ($350)
5. **Review Cart** - See the total calculation with tax and loyalty points
6. **Complete Order** - Click "Complete Order" to see success animation
7. **View Dashboard** - Navigate to `/dashboard` to see analytics

### Demo Data Available

**Customers:**
- Marcus Chen - 2,850 points, 24 visits
- Isabella Rodriguez - 5,420 points, 42 visits
- James Wilson - 1,200 points, 12 visits
- Sofia Patel - 3,650 points, 31 visits

**Menu Items:**
- Cocktails: Velvet Martini, Midnight Old Fashioned, Neon Mojito, Purple Haze
- Bottles: Grey Goose ($95), Clase Azul ($450), Don Julio 1942 ($280)
- Champagne: Dom Pérignon ($350), Moët & Chandon ($120)
- Beer: Craft IPA ($9), Premium Lager ($8)
- Services: VIP Table Service ($500), Bottle Presentation ($150)

---

## 🏗️ Tech Stack

**Frontend:**
- Next.js 15.5.6 (App Router, React Server Components, Turbopack)
- React 19.1.0
- TypeScript 5
- Tailwind CSS 4.0
- Zustand (state management)
- Lucide React (icons)

**Current POC:**
- Mock data (no database required)
- No authentication required
- No payment processing

**Production Ready:**
- PostgreSQL + Prisma ORM
- Clerk authentication
- Stripe Terminal payments

---

## 📁 Project Structure

```
velvet/
├── app/                          # Next.js 15 App Router
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── dashboard/
│   │   └── page.tsx             # Admin dashboard
│   ├── pos/
│   │   └── page.tsx             # POS interface
│   └── api/                      # API routes
│       ├── orders/route.ts
│       ├── customers/route.ts
│       ├── menu/route.ts
│       └── stats/route.ts
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── button.tsx
│   │   └── card.tsx
│   └── pos/                      # POS-specific components
│       ├── cart.tsx
│       ├── menu-grid.tsx
│       ├── category-filter.tsx
│       └── customer-search.tsx
├── lib/
│   ├── store.ts                  # Zustand state management
│   ├── utils.ts                  # Utility functions
│   └── mock-data.ts              # Demo data for POC
├── public/                       # Static assets
└── package.json
```

---

## 🛠️ Available Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready to deploy"
   git push origin main
   ```

2. **Deploy**
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js
   - Click "Deploy"

Your app will be live in minutes at `https://your-app.vercel.app`

### Environment Variables for Production

When deploying, add these in your hosting platform's dashboard:
- See `.env.local.example` for the full list
- Currently, the POC works without any env vars
- For production, you'll need Clerk, Database, and Stripe keys

---

## 🔧 Customization

### Adding Menu Items

Edit `lib/mock-data.ts`:

```typescript
export const mockMenuItems: MenuItem[] = [
  {
    id: '14',
    name: 'Your New Item',
    price: 20,
    category: 'Cocktails', // or Bottles, Champagne, Beer, Services
    image: '🍹',
  },
  // ... existing items
]
```

### Adding Customers

Edit `lib/mock-data.ts`:

```typescript
export const mockCustomers: Customer[] = [
  {
    id: 'c5',
    name: 'Your Customer',
    email: 'customer@example.com',
    phone: '+1 (555) 123-4567',
    loyaltyPoints: 1000,
    totalSpent: 1500,
    visits: 10,
  },
  // ... existing customers
]
```

### Changing Colors

The app uses a purple/pink theme. To customize, edit `tailwind.config.ts` or update classes in components:
- Primary: `purple-600` / `purple-700`
- Accent: `pink-500` / `pink-600`
- Success: `green-600` / `green-700`

---

## 📚 Additional Documentation

- **ARCHITECTURE.md** - Detailed technical architecture and design decisions
- **HANDOVER.md** - Complete engineer onboarding guide with examples
- **QUICKSTART.md** - 5-minute quick start guide
- **DEMO_SCRIPT.md** - Guide for creating demo videos
- **PROPOSAL.md** - Business case and MVP roadmap

---

## ❓ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or Next.js will automatically use the next available port
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
rm -rf .next
npm run build
```

### TypeScript Errors
```bash
npx tsc --noEmit  # Check all type errors
```

---

## 🚀 Next Steps for Production MVP

This POC demonstrates all core features. To make it production-ready:

### Week 1-4: Database & Auth
- [ ] Set up PostgreSQL database
- [ ] Integrate Prisma ORM
- [ ] Add Clerk authentication
- [ ] Implement role-based access control

### Week 5-8: Payments & Features  
- [ ] Integrate Stripe Terminal
- [ ] Build receipt generation
- [ ] Add email/SMS notifications
- [ ] Implement inventory tracking

### Week 9-12: Polish & Launch
- [ ] Real-time updates (WebSockets)
- [ ] Advanced reporting
- [ ] Multi-venue support
- [ ] Production deployment & pilot

See **HANDOVER.md** for detailed implementation guide.

---

## 🤝 Contributing

This is a POC project. For production development:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software for POC demonstration purposes.

---

## 📞 Questions or Issues?

- **Documentation**: Check ARCHITECTURE.md and HANDOVER.md for detailed info
- **Issues**: Create a GitHub issue with details
- **Developer**: Abdul Rehman Mehar ([@AbdulRehmanMehar](https://github.com/AbdulRehmanMehar))

---

<div align="center">

**Built with ❤️ for the nightlife industry**

[Start Demo](http://localhost:3000) · [View Docs](#) · [Report Bug](#)

</div>
