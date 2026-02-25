# Xana National News (XNN) Platform

## Enterprise Global Media Platform

A fully functional, production-ready global news platform built with modern web technologies.

---

## 🏗 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        XNN PLATFORM                             │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 14)                                          │
│  ├── Server Components (SSR/SSG)                               │
│  ├── Client Components (Interactive UI)                        │
│  ├── API Routes (RESTful Endpoints)                            │
│  └── Middleware (Auth, Rate Limiting)                          │
├─────────────────────────────────────────────────────────────────┤
│  Backend Services                                               │
│  ├── Authentication (JWT + Refresh Tokens)                     │
│  ├── Role-Based Access Control (RBAC)                          │
│  ├── Article Management System                                 │
│  ├── Comment System                                            │
│  ├── Newsletter System                                         │
│  ├── Broadcast Module                                          │
│  ├── Intelligence Portal                                       │
│  └── Game System                                               │
├─────────────────────────────────────────────────────────────────┤
│  Data Layer                                                     │
│  ├── PostgreSQL (Primary Database)                             │
│  ├── Redis (Caching + Sessions)                                │
│  └── S3 (Media Storage)                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🧱 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations and transitions
- **Radix UI** - Accessible UI primitives

### Backend
- **Next.js API Routes** - Server-side endpoints
- **PostgreSQL** - Primary database
- **Redis** - Caching and session storage
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-service orchestration
- **Nginx** - Reverse proxy (production)

---

## 📁 Project Structure

```
xnn-platform/
├── app/                          # Next.js App Router
│   ├── (site)/                   # Public website routes
│   ├── (dashboard)/              # User dashboard routes
│   ├── (admin)/                  # Admin panel routes
│   ├── (intel)/                  # Intelligence portal routes
│   ├── api/                      # API endpoints
│   │   ├── auth/                 # Authentication routes
│   │   ├── articles/             # Article CRUD
│   │   ├── users/                # User management
│   │   ├── admin/                # Admin operations
│   │   ├── broadcast/            # Broadcast system
│   │   ├── intel/                # Intelligence reports
│   │   └── game/                 # Word game
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── ui/                       # UI primitives
│   ├── navigation.tsx            # Main navigation
│   ├── footer.tsx                # Site footer
│   ├── sections/                 # Page sections
│   └── ...
├── lib/                          # Utility libraries
│   ├── db/                       # Database utilities
│   │   ├── index.ts              # PostgreSQL client
│   │   └── redis.ts              # Redis client
│   ├── auth/                     # Authentication
│   │   └── index.ts              # Auth utilities
│   ├── middleware/               # Middleware
│   │   ├── auth.ts               # Auth middleware
│   │   └── rateLimit.ts          # Rate limiting
│   └── utils/                    # Utilities
│       ├── index.ts              # General utilities
│       └── validation.ts         # Zod schemas
├── types/                        # TypeScript types
│   └── index.ts                  # All type definitions
├── database/                     # Database files
│   ├── schema.sql                # Full schema
│   ├── migrate.js                # Migration script
│   └── seed.js                   # Seed data
├── docker/                       # Docker configs
│   └── nginx.conf                # Nginx configuration
├── tests/                        # Test files
│   ├── unit/                     # Unit tests
│   └── integration/              # Integration tests
├── Dockerfile                    # Docker build
├── docker-compose.yml            # Service orchestration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind config
└── next.config.js                # Next.js config
```

---

## 🗄 Database Schema

### Core Tables
- **organizations** - Multi-tenant support
- **roles** - Role definitions with permissions
- **users** - User accounts with RBAC
- **user_sessions** - Session management

### Content Tables
- **articles** - News articles with full metadata
- **article_versions** - Revision history
- **article_tags** - Article-tag relationships
- **article_media** - Associated media
- **categories** - Content categories
- **regions** - Geographic regions
- **tags** - Content tags

### Interaction Tables
- **comments** - User comments
- **saved_articles** - User bookmarks
- **article_views** - View tracking
- **article_likes** - Like tracking

### System Tables
- **broadcast_programs** - TV programs
- **broadcast_schedules** - Show schedules
- **intelligence_reports** - Classified reports
- **game_words** - Word game dictionary
- **game_stats** - Player statistics
- **audit_logs** - Activity logging
- **breaking_ticker** - Breaking news

---

## 🔐 Authentication & Authorization

### Roles & Permissions

| Role | Level | Permissions |
|------|-------|-------------|
| Guest | 0 | read:public |
| Subscriber | 10 | + read:premium, comment, save:articles |
| Journalist | 20 | + create:article, edit:own |
| Editor | 30 | + edit:any, publish:article, manage:comments |
| Intelligence Officer | 35 | + read:intelligence |
| Admin | 40 | + manage:users, manage:settings, view:analytics |
| Super Admin | 100 | Full access (*) |

### JWT Token Structure
```typescript
{
  userId: string;
  email: string;
  role: string;
  permissions: string[];
  clearanceLevel: number;
  iat: number;
  exp: number;
}
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/xnn/platform.git
cd xnn-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start services with Docker**
```bash
docker-compose up -d
```

5. **Run database migrations**
```bash
npm run db:migrate
```

6. **Seed the database**
```bash
npm run db:seed
```

7. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 🐳 Docker Deployment

### Development
```bash
docker-compose up -d
```

### Production
```bash
docker-compose -f docker-compose.yml --profile production up -d
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token

### Articles
- `GET /api/articles` - List articles
- `POST /api/articles` - Create article
- `GET /api/articles/[slug]` - Get single article
- `PATCH /api/articles/[slug]` - Update article
- `DELETE /api/articles/[slug]` - Delete article

### Users
- `GET /api/users/me` - Get current user
- `PATCH /api/users/me` - Update profile
- `GET /api/users/saved` - Get saved articles

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - List users
- `GET /api/admin/articles` - Article management

---

## 🎨 Design System

### Colors
- Background: `#F4F4F2` (light) / `#0B0C10` (dark)
- Text: `#0B0C10` (light) / `#FFFFFF` (dark)
- Accent/Red: `#D93A3A`
- Muted: `#6E6E73`

### Typography
- Headlines: Libre Baskerville (serif)
- Body: Inter (sans-serif)

### Components
- `xnn-card` - Card component with shadow
- `xnn-badge-breaking` - Breaking news badge
- `xnn-badge-category` - Category badge
- `xnn-btn-primary` - Primary button
- `xnn-btn-secondary` - Secondary button

---

## 🔒 Security Features

- **CSRF Protection** - Built into Next.js
- **XSS Prevention** - Input sanitization
- **Rate Limiting** - Redis-based rate limits
- **Helmet Headers** - Security headers
- **CORS Configuration** - Cross-origin settings
- **Secure Cookies** - HttpOnly, SameSite, Secure
- **Password Hashing** - bcryptjs with 12 rounds
- **JWT Tokens** - Short-lived access tokens
- **Role-Based Access** - Granular permissions
- **Audit Logging** - Activity tracking

---

## 📊 Performance Optimizations

- **Server-Side Rendering** - For SEO and performance
- **Static Generation** - Where possible
- **Redis Caching** - API response caching
- **Image Optimization** - Next.js Image component
- **Lazy Loading** - Components and images
- **Code Splitting** - Automatic by Next.js

---

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npx playwright test
```

---

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DB_HOST` | PostgreSQL host | Yes |
| `DB_PORT` | PostgreSQL port | Yes |
| `DB_NAME` | Database name | Yes |
| `DB_USER` | Database user | Yes |
| `DB_PASSWORD` | Database password | Yes |
| `REDIS_URL` | Redis connection URL | Yes |
| `JWT_SECRET` | JWT signing secret | Yes |
| `JWT_REFRESH_SECRET` | Refresh token secret | Yes |
| `S3_BUCKET` | S3 bucket name | No |
| `S3_ACCESS_KEY` | AWS access key | No |
| `S3_SECRET_KEY` | AWS secret key | No |

---

## 📄 License

Copyright © 2024 Xana National News. All rights reserved.

---

## 🤝 Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) before submitting pull requests.

---

## 📞 Support

For support, email support@xnn.com or visit our [Help Center](https://xnn.com/help).
