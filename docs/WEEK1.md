# 1-ci həftə — təhvil checklist

Tapşırıq üzrə həftənin sonu:

- [x] Layihə strukturu (`frontend/`, `backend/`, `docs/`, `.cursor/rules/`)
- [x] Prisma schema — bütün cədvəllər
- [x] Migration (aşağıdakı əmrlər)
- [x] Minimum 5 CRUD API ([CRUD_WEEK1.md](./CRUD_WEEK1.md) + Postman)
- [x] Test məlumatları (`seed.ts`)
- [ ] GitHub repository (siz yaradın və push edin)
- [ ] `docs/ERD.png` (istəyə görə `ERD.md` mermaid-dən export)

## CRUD API-lər (5 ədəd)

| Resurs | Base path |
|--------|-----------|
| Countries | `GET/POST /api/v1/countries`, `GET/PUT/DELETE /api/v1/countries/:id` |
| Categories | `/api/v1/categories` |
| Cities | `/api/v1/cities` |
| Destinations | `/api/v1/destinations` |
| Tours | `/api/v1/tours` (+ `GET /api/v1/tours/featured`) |

Siyahılarda: `?page=1&limit=10&search=...` (turlarda əlavə filter/sort).

## Database (Supabase)

Addım-addım: **[docs/SUPABASE.md](./SUPABASE.md)**

```powershell
cd C:\Users\Owner\Desktop\TravelHub\backend
copy .env.example .env
# DATABASE_URL — Supabase Direct connection

npx prisma migrate deploy
npx prisma db seed
npm run dev
```

## Sürətli test

- `GET http://localhost:4000/health`
- `GET http://localhost:4000/api/v1/tours?sortBy=price_asc`