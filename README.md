# Zoho Recruit Clone - Full-Featured ATS System

A modern, production-ready Applicant Tracking System (ATS) built with Next.js, PostgreSQL, and Docker. This is a complete clone of Zoho Recruit with all essential recruiting features.

## 🚀 Features

### Core Functionality
- ✅ **Multi-Tenant Architecture** - Support multiple companies in one deployment
- ✅ **User Authentication** - Secure login/registration with NextAuth.js
- ✅ **Job Management** - Create, edit, publish, and manage job postings
- ✅ **Candidate Database** - Centralized resume repository with search
- ✅ **Application Tracking** - Full pipeline management (Applied → Screening → Interview → Offer → Hired)
- ✅ **Public Career Portal** - Branded job board for each company
- ✅ **Interview Scheduling** - Schedule and track interviews
- ✅ **Analytics Dashboard** - Real-time hiring metrics
- ✅ **Activity Logging** - Complete audit trail
- ✅ **Email Notifications** - Automated candidate communications (ready to integrate)
- ✅ **File Storage** - S3-compatible resume storage (MinIO/AWS S3)

### Technical Features
- 🔒 Secure authentication with role-based access control
- 🎨 Modern UI with Tailwind CSS and shadcn/ui components
- 📱 Fully responsive design
- 🐳 Docker containerization for easy deployment
- 📊 PostgreSQL database with Prisma ORM
- ⚡ Server-side rendering with Next.js 14
- 🔍 Advanced search and filtering
- 🎯 Type-safe TypeScript codebase

## 📋 Prerequisites

- Docker and Docker Compose installed on your system
- Node.js 20+ (for local development)
- Git

## 🏃 Quick Start

### Option 1: Docker Deployment (Recommended)

The easiest way to get started. Everything runs in containers with a single command:

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd test_repo1

# 2. Run the startup script
chmod +x start.sh
./start.sh

# The script will:
# - Start all services (PostgreSQL, MinIO, Next.js App)
# - Run database migrations
# - Seed demo data
# - Display access URLs and credentials

# 3. Access the application
# Main App: http://localhost:3000
# MinIO Console: http://localhost:9001
```

### Option 2: Manual Docker Setup

```bash
# 1. Start all services
docker-compose up -d

# 2. Wait 30-60 seconds for services to initialize

# 3. Run migrations and seed
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run prisma:seed

# 4. Access at http://localhost:3000
```

### Option 3: Local Development

For development with hot-reload:

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL and MinIO
docker-compose up postgres minio -d

# 3. Run database migrations
npx prisma migrate dev

# 4. Seed the database
npm run prisma:seed

# 5. Start development server
npm run dev
```

## 🔐 Demo Credentials

```
Email: admin@techcorp.com
Password: password123

OR

Email: recruiter@techcorp.com
Password: password123
```

## 📁 Project Structure

```
├── app/                      # Next.js 14 App Router
│   ├── api/                 # API routes
│   ├── dashboard/          # Protected dashboard pages
│   ├── careers/            # Public career portal
│   └── login/register/     # Auth pages
├── components/             # React components
│   └── ui/                # Reusable UI components
├── lib/                   # Utility libraries
├── prisma/               # Database schema
├── docker-compose.yml    # Docker configuration
└── README.md            # This file
```

## 🎯 Key Features in Detail

### Job Management
- Rich job descriptions with Markdown support
- Multiple employment types
- Salary ranges and benefits
- Skills tagging
- Draft/Published workflow

### Candidate Database
- Automatic profile creation from applications
- Resume storage
- Skills-based search
- Experience tracking

### Application Tracking
- Complete hiring pipeline
- Status updates with history
- Rating system
- Interview scheduling
- Activity logging

### Career Portal
- Public job board per company
- Mobile-responsive
- Direct applications
- No login required

### Interview Scheduling
- Multiple interview types
- Calendar integration ready
- Meeting links
- Status tracking

## 🔧 Configuration

Environment variables in `.env`:

```bash
DATABASE_URL="postgresql://zoho_user:zoho_password_secure_2024@localhost:5432/zoho_recruit"
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin123"
S3_BUCKET="resumes"
```

## 📊 Database Management

```bash
# Create migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Open Prisma Studio
npx prisma studio

# Reset database (DEV ONLY)
npx prisma migrate reset
```

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🐛 Troubleshooting

### Services won't start
```bash
docker-compose logs app
docker-compose restart
```

### Database errors
```bash
docker-compose exec postgres psql -U zoho_user -d zoho_recruit -c "SELECT 1;"
```

### Reset everything
```bash
docker-compose down -v
./start.sh
```

## 📈 Production Deployment

1. Update environment variables
2. Use managed PostgreSQL (AWS RDS, DigitalOcean)
3. Switch to AWS S3 for file storage
4. Deploy with Docker Compose or Kubernetes
5. Set up SSL/TLS certificates
6. Configure monitoring and logging

## 🤝 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL 16
- **Storage**: MinIO (S3-compatible)
- **Auth**: NextAuth.js
- **UI**: shadcn/ui, Radix UI

## 📞 Support

For help:
1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. Review Docker logs
3. Ensure all services are running
4. Verify environment variables

## 📄 License

MIT License

---

**Happy Recruiting! 🎉**