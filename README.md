# Furniture Sales Rep Management Platform

A comprehensive web application designed for furniture sales representatives to manage their account bases, create presentations, track retail floor products, and generate purchase orders.

## Features

### 🎯 Core Functionality

- **Multi-tenant SaaS Platform** - Support for sales reps from multiple furniture manufacturers
- **Brand Access Control** - Reps only see brands they're verified to represent
- **Team Collaboration** - Optional team plans for data sharing (default: independent)
- **Role-based Access** - Admin, Sales Manager, and Sales Rep roles

### 📊 Presentation Builder

- AI-assisted collection selection based on criteria
- Template-based slide generation with:
  - Hero collection image
  - 2x4 product grid (SKU, image, dimensions, pricing)
  - Product associations/upsells tab
- Flexible product swapping across collections
- Dual output: Web-based slideshow + PDF export

### 🏪 Floor Tracking

- **Floor Slots Management** - Track products on retail floors per store
- **Collection-based or Custom Slots** - Flexible slot types
- **Margin Calculator** - Auto-calculate margins using database cost vs. retail price
- **Velocity Tracking** - 30/90/365 day performance metrics
- **CSV Import** - Bulk upload velocity data from manufacturer reports
- **Historical Tracking** - Optional audit trail of floor changes
- **Account-level Tracking** - For chains with identical floors across stores

### 🛒 Purchase Orders

- Cart-style PO creation per store
- Multi-store orders (add other stores from same account)
- Order status tracking (Draft, Submitted, Confirmed, Cancelled)

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library (to be added)

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM** - Type-safe database client
- **PostgreSQL** - Primary database

### Authentication
- **NextAuth.js** - Session management & auth
- **bcrypt** - Password hashing

### Additional Libraries
- **Zustand** - State management
- **Zod** - Schema validation
- **@react-pdf/renderer** - PDF generation
- **Papa Parse** - CSV processing

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── api/             # API routes
│   │   └── auth/        # NextAuth configuration
│   └── ...              # Page routes
├── components/          # React components
├── lib/                 # Utility functions
│   ├── prisma.ts       # Prisma client
│   ├── auth.ts         # Password hashing utilities
│   └── auth-config.ts  # NextAuth configuration
├── types/               # TypeScript type definitions
│   ├── index.ts        # Shared types
│   └── next-auth.d.ts  # NextAuth type extensions
└── hooks/               # Custom React hooks

prisma/
└── schema.prisma        # Database schema
```

## Database Schema

### Core Entities

**User Management**
- Users (with role-based access)
- Team Plans
- User-Brand Access (multi-tenant)

**Product Catalog**
- Brands
- Collections
- Products
- Product Associations (upsells/cross-sells)

**Account Management**
- Accounts (retail chains)
- Stores
- User-Account relationships

**Floor Tracking**
- Floor Slots (per store or account-level)
- Slot Products
- Velocity Data (30/90/365 day metrics)
- Floor Slot History (audit trail)

**Presentations**
- Presentations
- Presentation Slides
- Slide Products (2x4 grid)

**Purchase Orders**
- Purchase Orders
- Order Items
- Additional Stores (multi-store orders)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simps
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and configure:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` - Your app URL (default: http://localhost:3000)

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run migrations (creates database tables)
   npx prisma migrate dev --name init

   # (Optional) Seed initial data
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Database Management

```bash
# View database in Prisma Studio
npx prisma studio

# Create a new migration
npx prisma migrate dev --name <migration_name>

# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# Generate Prisma Client after schema changes
npx prisma generate
```

## Development Roadmap

### Phase 1: Foundation ✅
- [x] Project setup with Next.js + TypeScript
- [x] Database schema design
- [x] Authentication system (NextAuth)
- [x] Basic folder structure
- [x] Type definitions

### Phase 2: Core Features (Next)
- [ ] User management (registration, login, profile)
- [ ] Brand & product catalog CRUD
- [ ] Account & store management
- [ ] Basic UI components with shadcn/ui

### Phase 3: Presentation Builder
- [ ] Collection selection interface
- [ ] Template-based slide creation (2x4 grid)
- [ ] Product swapping functionality
- [ ] Product associations management
- [ ] Web slideshow viewer
- [ ] PDF export functionality
- [ ] AI-assisted collection selection

### Phase 4: Floor Tracking
- [ ] Floor slot creation & management
- [ ] Product assignment to slots
- [ ] Margin calculator
- [ ] Velocity data entry interface
- [ ] CSV import for velocity data
- [ ] Historical tracking & audit logs
- [ ] Account-level tracking option

### Phase 5: Purchase Orders
- [ ] Cart-style PO builder
- [ ] Multi-store order support
- [ ] Order status management
- [ ] Order history & search

### Phase 6: Advanced Features
- [ ] AI collection recommendations
- [ ] Analytics & reporting
- [ ] Cloud file storage (AWS S3/Cloudflare R2)
- [ ] Export capabilities (Excel, CSV)
- [ ] Mobile-responsive UI
- [ ] Performance optimizations

### Phase 7: Integrations (Future)
- [ ] ERP system integration hooks
- [ ] Inventory management APIs
- [ ] Accounting software connectors

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for JWT encryption | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `AWS_ACCESS_KEY_ID` | AWS credentials for S3 | No |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key | No |
| `AWS_REGION` | AWS region | No |
| `AWS_S3_BUCKET` | S3 bucket name | No |
| `OPENAI_API_KEY` | OpenAI API key for AI features | No |

## API Routes

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout
- `GET /api/auth/session` - Get current session

### (To be implemented)
- `/api/users` - User management
- `/api/brands` - Brand management
- `/api/collections` - Collection CRUD
- `/api/products` - Product CRUD
- `/api/accounts` - Account management
- `/api/stores` - Store management
- `/api/floor-slots` - Floor tracking
- `/api/presentations` - Presentation builder
- `/api/purchase-orders` - PO management

## Contributing

This is a private project currently in active development.

## License

Proprietary - All rights reserved
