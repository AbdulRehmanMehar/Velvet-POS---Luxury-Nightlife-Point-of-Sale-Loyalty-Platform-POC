# 🚀 Quick Start Guide - Velvet POS POC

Get the Velvet POC running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm
- A code editor (VS Code recommended)

## Installation Steps

### 1. Clone & Install
```bash
# Navigate to project directory
cd visualcare

# Install dependencies
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000` (or next available port)

### 3. Explore the POC

Open your browser and visit:

- **Landing Page**: `http://localhost:3000/`
  - See the product overview and features
  
- **POS System**: `http://localhost:3000/pos`
  - Try searching for a customer (type "Marcus", "Isabella", "James", or "Sofia")
  - Add items to cart
  - Adjust quantities
  - Complete an order
  
- **Dashboard**: `http://localhost:3000/dashboard`
  - View analytics and metrics
  - See recent orders
  - Check top loyalty members

## Demo Workflow

### Complete Order Flow

1. **Go to POS** (`/pos`)
2. **Search for Customer**:
   - Type "Marcus" in the search box
   - Select "Marcus Chen" from results
   - See his loyalty points (2,850 points)

3. **Add Products**:
   - Click "Cocktails" category
   - Add "Velvet Martini" to cart (click the card)
   - Add more items as desired

4. **Review Cart**:
   - See items in right sidebar
   - Adjust quantities with +/- buttons
   - View subtotal, tax, and total

5. **Complete Order**:
   - Click "Complete Order" button
   - See success animation
   - Notice loyalty points earned

6. **Check Dashboard**:
   - Navigate to Dashboard
   - See the order in "Recent Orders"
   - View updated metrics

## Available Demo Data

### Customers
- **Marcus Chen**: 2,850 points, 24 visits
- **Isabella Rodriguez**: 5,420 points, 42 visits  
- **James Wilson**: 1,200 points, 12 visits
- **Sofia Patel**: 3,650 points, 31 visits

### Menu Categories
- **Cocktails**: Velvet Martini, Midnight Old Fashioned, Neon Mojito, Purple Haze
- **Bottles**: Grey Goose, Clase Azul, Don Julio 1942
- **Champagne**: Dom Pérignon, Moët & Chandon
- **Beer**: Craft IPA, Premium Lager
- **Services**: VIP Table Service, Bottle Presentation

## Common Commands

```bash
# Development (with Turbopack)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Type check
npx tsc --noEmit

# Lint code
npm run lint
```

## Project Structure Quick Reference

```
app/
├── page.tsx           # Landing page
├── pos/page.tsx       # POS interface
├── dashboard/page.tsx # Dashboard
└── api/               # API routes

components/
├── ui/                # Reusable components
└── pos/               # POS-specific components

lib/
├── store.ts           # State management
├── utils.ts           # Helper functions
└── mock-data.ts       # Demo data
```

## Testing Features

### POS System
✅ Customer search and selection  
✅ Category filtering  
✅ Add/remove items from cart  
✅ Quantity adjustments  
✅ Loyalty points calculation  
✅ Order completion  
✅ Success animation  

### Dashboard
✅ Revenue metrics  
✅ Order count  
✅ Customer analytics  
✅ Recent orders list  
✅ Top loyalty members  
✅ Venue information  

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or let Next.js use next available port (automatic)
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check all type errors
npx tsc --noEmit
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Next Steps After POC

1. **Review Code**: Check out the component structure
2. **Read Documentation**:
   - `README.md` - Full documentation
   - `ARCHITECTURE.md` - Technical details
   - `HANDOVER.md` - Engineer guide
3. **Plan MVP**: Review the 8-12 week roadmap
4. **Set Up Production**: Follow deployment guide

## Need Help?

- **Documentation**: See README.md for detailed info
- **Architecture**: Check ARCHITECTURE.md for technical details
- **Code Questions**: Review HANDOVER.md
- **GitHub**: Check repository issues

## Quick Tips

💡 **Tip 1**: Use browser DevTools to inspect the state management (Zustand)  
💡 **Tip 2**: Check Network tab to see API calls  
💡 **Tip 3**: Try different screen sizes - it's fully responsive!  
💡 **Tip 4**: Open POS in one tab, Dashboard in another to see data flow  
💡 **Tip 5**: Check the console for any helpful debug messages  

## What's Working

✅ Full POS workflow  
✅ Customer search & loyalty  
✅ Real-time cart updates  
✅ Order completion  
✅ Dashboard analytics  
✅ Responsive design  
✅ API routes structure  
✅ Type-safe TypeScript  
✅ Beautiful UI/UX  

## What's Next (MVP)

🔲 Database integration (PostgreSQL)  
🔲 Authentication (Clerk)  
🔲 Payment processing (Stripe)  
🔲 Receipt printing  
🔲 Real-time updates  
🔲 Email notifications  

---

## 🎉 You're All Set!

The POC is now running. Explore the features, test the workflows, and see how Velvet can transform nightlife venue management!

**Questions?** Check the main README.md or reach out to the project creator.

**Happy exploring!** ✨🌃
