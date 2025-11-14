# 🎯 Quick Setup Guide - Zoho Recruit Clone

This guide will get you up and running in **5 minutes or less**.

## Prerequisites

✅ Docker Desktop installed and running
✅ Git installed

## Setup Steps

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd test_repo1
```

### 2️⃣ Make the startup script executable (Linux/Mac)

```bash
chmod +x start.sh
```

### 3️⃣ Run the startup script

**Linux/Mac:**
```bash
./start.sh
```

**Windows (PowerShell):**
```powershell
docker-compose up -d
# Wait 30 seconds
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npm run prisma:seed
```

### 4️⃣ Access the Application

Open your browser and go to:
- **Main App**: http://localhost:3000
- **MinIO Console**: http://localhost:9001

### 5️⃣ Login

Use these demo credentials:

```
Email: admin@techcorp.com
Password: password123
```

## 🎉 That's It!

You now have a fully functional ATS system running locally.

## What's Running?

- ✅ **PostgreSQL** - Database (port 5432)
- ✅ **MinIO** - File storage (ports 9000, 9001)
- ✅ **Next.js App** - Web application (port 3000)

## Quick Commands

### View Logs
```bash
docker-compose logs -f app
```

### Stop All Services
```bash
docker-compose down
```

### Restart Services
```bash
docker-compose restart
```

### Access Database
```bash
docker-compose exec postgres psql -U zoho_user -d zoho_recruit
```

### Reset Database
```bash
docker-compose exec app npx prisma migrate reset
```

## Testing the System

1. **Login** at http://localhost:3000
2. **View Dashboard** - See metrics and recent applications
3. **Create a Job**:
   - Go to Jobs → Create Job
   - Fill in the details
   - Set status to "Published"
4. **Access Career Portal**:
   - Find your company ID in the dashboard
   - Visit http://localhost:3000/careers/{companyId}
5. **Apply for a Job** as a candidate
6. **Track Application** in the Applications tab

## Need Help?

Check the main [README.md](README.md) for:
- Detailed feature documentation
- Troubleshooting guide
- Production deployment instructions
- Advanced configuration

## Common Issues

### Docker not starting?
- Make sure Docker Desktop is running
- Check if ports 3000, 5432, 9000, 9001 are available

### Database connection errors?
- Wait 60 seconds after starting services
- Check logs: `docker-compose logs postgres`

### Can't access the app?
- Ensure Docker services are running: `docker-compose ps`
- Check app logs: `docker-compose logs app`

---

**Enjoy your new ATS system! 🚀**
