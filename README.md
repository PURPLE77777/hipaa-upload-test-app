# HIPAA-Compliant File Upload System

A HIPAA-compliant file upload system with end-to-end encryption, audit logging, and secure authentication.

## 🚀 Quick Start with Docker

### Prerequisites

- Docker & Docker Compose
- Git

### 1. Clone & Setup

```bash
git clone <repository-url>
cd HipaaUploadTestApp
```

### 2. Configure Environment

**Backend:**
```bash
cd backend
cp .env.development.example .env.development
```

**Frontend:**
```bash
cd ../frontend
cp .env.development.local.example .env.development.local
```

### 3. Launch Application

**Development Mode (with hot reload):**
```bash
docker compose -f docker-compose.dev.yml up --build
```

**Access:**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api/v1

### 4. Login Credentials

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| `admin` | `admin123` | ADMIN | Full access (can upload files)|
| `user` | `user123` | USER | Upload files (can upload files)|
| `readonly` | `readonly123` | READONLY | View only (can't upload files) |

## 📦 Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **Backend:** NestJS 11, TypeScript, Winston, JWT, bcrypt
- **Database:** In-memory (demo), ready for PostgreSQL/MongoDB
- **DevOps:** Docker, Docker Compose

## 📝 API Endpoints

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/upload` - Upload encrypted file
- `GET /api/v1/upload/:id` - Get file metadata

## ⚠️ Production Notes

This is a demo application. For production it needs to do such things:

1. Replace in-memory user storage with a database
2. Use proper secrets management (AWS Secrets Manager)
3. Enable HTTPS with valid SSL certificates
4. Configure proper CORS origins
5. Implement rate limiting
6. Set up monitoring and alerting
7. Regular security audits
