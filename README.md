# TravelHub

Turizm və səyahət rezervasiya platforması (Full Stack Final Project).

## Texnologiyalar

| Sahə | Texnologiya |
|------|-------------|
| Frontend | Next.js, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js, Zod |
| Database | PostgreSQL, Prisma |
| Deployment | Vercel (frontend), VPS (backend) |

## Layihə strukturu

```
travelhub/
├── frontend/          # Next.js — API-yə yalnız HTTP ilə qoşulur
├── backend/           # Express REST API (/api/v1)
├── docs/              # ERD, API, SQL sənədləri
├── .cursor/rules/     # Cursor qaydaları
└── README.md
```

## Başlatma

### Tələblər

- Node.js 20+
- PostgreSQL
- pnpm və ya npm

### Backend (Supabase PostgreSQL)

```bash
cd backend
cp .env.example .env
# DATABASE_URL — Supabase Dashboard → Database → Direct connection URI
```

Ətraflı: [docs/SUPABASE.md](./docs/SUPABASE.md)

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.example .env.local
# NEXT_PUBLIC_API_URL backend ünvanına uyğun olsun
npm install
npm run dev
```

## API

Bütün endpointlər: `http://localhost:<PORT>/api/v1`  
Ətraflı: [docs/API.md](./docs/API.md)

## SQL tapşırıqları

[backend/prisma/queries.sql](./backend/prisma/queries.sql) və [docs/SQL.md](./docs/SQL.md)

## Git

`.env` faylları repozitoriyaya daxil edilmir. Commit mesajları aydın və məqsədli olmalıdır.

## 4 həftəlik plan

1. Database, Prisma, minimum CRUD API
2. Auth, rollar, Tours & Bookings, Postman
3. Public + Customer + Admin UI, inteqrasiya
4. Test, təhlükəsizlik, deploy, sənədləşdirmə