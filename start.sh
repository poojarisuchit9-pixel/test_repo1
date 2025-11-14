#!/bin/bash

echo "🚀 Starting Zoho Recruit Clone ATS System..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install it and try again."
    exit 1
fi

echo -e "${BLUE}Step 1/5: Stopping any existing containers...${NC}"
docker-compose down

echo ""
echo -e "${BLUE}Step 2/5: Starting services (PostgreSQL, MinIO, App)...${NC}"
docker-compose up -d

echo ""
echo -e "${BLUE}Step 3/5: Waiting for services to be ready...${NC}"
echo "This may take 30-60 seconds..."
sleep 10

# Wait for PostgreSQL
echo -e "${YELLOW}Waiting for PostgreSQL...${NC}"
for i in {1..30}; do
    if docker-compose exec -T postgres pg_isready -U zoho_user -d zoho_recruit > /dev/null 2>&1; then
        echo -e "${GREEN}✓ PostgreSQL is ready${NC}"
        break
    fi
    echo -n "."
    sleep 2
done

echo ""
echo -e "${BLUE}Step 4/5: Running database migrations...${NC}"
docker-compose exec -T app npx prisma migrate deploy

echo ""
echo -e "${BLUE}Step 5/5: Seeding database with demo data...${NC}"
docker-compose exec -T app npm run prisma:seed

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}✅ Zoho Recruit Clone is ready!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${YELLOW}📝 Access the application:${NC}"
echo -e "   Main App:        ${BLUE}http://localhost:3000${NC}"
echo -e "   MinIO Console:   ${BLUE}http://localhost:9001${NC}"
echo ""
echo -e "${YELLOW}🔐 Demo Login Credentials:${NC}"
echo -e "   Email:    ${BLUE}admin@techcorp.com${NC}"
echo -e "   Password: ${BLUE}password123${NC}"
echo ""
echo -e "   Email:    ${BLUE}recruiter@techcorp.com${NC}"
echo -e "   Password: ${BLUE}password123${NC}"
echo ""
echo -e "${YELLOW}📊 View Logs:${NC}"
echo -e "   docker-compose logs -f app"
echo ""
echo -e "${YELLOW}🛑 Stop Services:${NC}"
echo -e "   docker-compose down"
echo ""
echo -e "${GREEN}Happy Recruiting! 🎉${NC}"
