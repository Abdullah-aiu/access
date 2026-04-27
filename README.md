# Access - SaaS Hotel Management Platform

منصة Access - منصة SaaS شاملة لإدارة الفنادق والحجوزات

[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://docker.com)
[![NestJS](https://img.shields.io/badge/NestJS-Backend-red.svg)](https://nestjs.com)
[![Next.js](https://img.shields.io/badge/Next.js-Frontend-black.svg)](https://nextjs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-green.svg)](https://mongodb.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Language-blue.svg)](https://typescriptlang.org)

## 📋 Overview

Access is a comprehensive SaaS (Software as a Service) platform designed for hotel management. Built with modern technologies, it provides hotel operators with powerful tools to manage rooms, bookings, guests, and operations efficiently. The platform features multi-tenant architecture, allowing multiple hotels to operate independently while sharing the same infrastructure.

## ✨ Features

### 🏨 Core Hotel Management
- **Room Inventory Management**: Complete room catalog with status tracking
- **Booking System**: Guest reservations with check-in/check-out functionality
- **Guest Management**: Comprehensive guest profiles and history
- **Real-time Status Updates**: Live room and booking status monitoring

### 👥 Multi-Tenant Architecture
- **Tenant Isolation**: Each hotel operates in its own secure environment
- **Custom Branding**: White-label capabilities for different hotel chains
- **Scalable Infrastructure**: Support for unlimited hotel tenants

### 🔐 Security & Authentication
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Different permission levels (Super Admin, Hotel Admin)
- **Data Privacy**: Tenant-specific data isolation

### 🌍 Internationalization
- **Arabic RTL Support**: Complete right-to-left interface
- **Multi-language Ready**: Extensible for additional languages

### 📊 Analytics & Reporting
- **Dashboard Analytics**: Real-time hotel performance metrics
- **Revenue Tracking**: Financial reporting and analytics
- **Occupancy Reports**: Room utilization and booking statistics

## 🛠️ Technology Stack

### Backend
- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js with JWT
- **Caching**: Redis
- **File Storage**: Cloudinary integration

### Frontend
- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **UI Components**: Custom components with RTL support

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MongoDB 6.0
- **Cache**: Redis 7
- **Reverse Proxy**: Nginx (production ready)

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/access.git
   cd access
   ```

2. **Environment Setup**
   ```bash
   # Backend environment
   cp backend/.env.example backend/.env

   # Frontend environment
   cp frontend/.env.local.example frontend/.env.local
   ```

3. **Start the application**
   ```bash
   # Make the script executable
   chmod +x run-local.sh

   # Run the application
   ./run-local.sh
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - MongoDB: localhost:27017
   - Redis: localhost:6379

## 📁 Project Structure

```
access/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── tenants/        # Multi-tenant management
│   │   ├── rooms/          # Room management
│   │   ├── bookings/       # Booking system
│   │   └── app.module.ts   # Main application module
│   ├── Dockerfile
│   └── package.json
├── frontend/                # Next.js Frontend
│   ├── app/                # Next.js 13+ app directory
│   │   ├── dashboard/      # Dashboard pages
│   │   ├── rooms/          # Room management pages
│   │   ├── bookings/       # Booking management pages
│   │   ├── login/          # Authentication
│   │   └── layout.tsx      # Root layout
│   ├── lib/                # Utility functions
│   ├── components/         # Reusable components
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml       # Docker orchestration
├── run-local.sh            # Development startup script
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/access

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Cloudinary (for file uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🏗️ Development

### Backend Development
```bash
cd backend
npm install
npm run start:dev
```

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Database
```bash
# Start MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:6.0

# Start Redis
docker run -d -p 6379:6379 --name redis redis:7
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm run test

# Frontend tests
cd frontend
npm run test
```

## 🚀 Deployment

### Production Build
```bash
# Build all services
docker-compose build

# Start production environment
docker-compose up -d
```

### Environment Setup for Production
- Configure production database (MongoDB Atlas recommended)
- Set up Redis instance
- Configure Cloudinary for file storage
- Set up domain and SSL certificates
- Configure reverse proxy (Nginx)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 API Documentation

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/profile` - Get user profile

### Hotel Management Endpoints
- `GET /rooms` - List all rooms
- `POST /rooms` - Create new room
- `PUT /rooms/:id` - Update room
- `DELETE /rooms/:id` - Delete room

- `GET /bookings` - List all bookings
- `POST /bookings` - Create new booking
- `PUT /bookings/:id` - Update booking
- `PUT /bookings/:id/checkin` - Check-in guest
- `PUT /bookings/:id/checkout` - Check-out guest

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Abdullah** - *Initial work* - [Your GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- NestJS Team for the amazing framework
- Next.js Team for the React framework
- MongoDB for the database
- All contributors and the open-source community

## 📞 Support

For support, email support@access-saas.com or join our Slack channel.

---

<div align="center">
  <p>Built with ❤️ for hotel operators worldwide</p>
  <p>
    <a href="#access---saas-hotel-management-platform">Back to top</a>
  </p>
</div>
