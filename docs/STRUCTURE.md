# TravelHub — fayl/qovluq strukturu

```
TravelHub/
├── .cursor/
│   └── rules/                    # Tapşırıq 10 — Cursor Rules
│       ├── project-architecture.mdc
│       ├── typescript-standards.mdc
│       ├── naming-conventions.mdc
│       ├── api-rules.mdc
│       ├── database-rules.mdc
│       ├── security-rules.mdc
│       └── error-handling.mdc
├── .gitignore
├── README.md
│
├── docs/
│   ├── API.md
│   ├── SQL.md
│   ├── STRUCTURE.md              # Bu fayl
│   ├── ERD.png                   # (siz əlavə edəcəksiniz)
│   └── postman/
│       └── TravelHub.postman_collection.json  # (2-ci həftə)
│
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   ├── schema.prisma         # Bütün cədvəllər + əlaqələr
│   │   ├── seed.ts
│   │   ├── queries.sql           # SQL tapşırıqları
│   │   └── migrations/
│   └── src/
│       ├── server.ts
│       ├── app.ts
│       ├── routes/
│       │   └── index.ts          # /api/v1 router
│       ├── config/
│       │   ├── env.ts
│       │   └── database.ts
│       ├── middlewares/
│       │   ├── auth.middleware.ts
│       │   ├── authorize.middleware.ts
│       │   ├── validate.middleware.ts
│       │   ├── rate-limit.middleware.ts
│       │   └── error.middleware.ts
│       ├── utils/
│       ├── types/
│       └── modules/
│           ├── auth/
│           ├── tours/
│           ├── destinations/
│           ├── bookings/         # Transaction + qiymət məntiqi
│           ├── payments/
│           ├── reviews/
│           ├── favorites/
│           ├── coupons/
│           ├── customers/
│           ├── dashboard/
│           ├── users/
│           ├── countries/
│           ├── cities/
│           ├── categories/
│           ├── blog/
│           └── company-settings/
│
└── frontend/
    ├── .env.example
    ├── package.json
    ├── next.config.ts
    ├── tailwind.config.ts
    ├── components.json           # shadcn/ui
    ├── public/
    └── src/
        ├── middleware.ts         # Route qorunması
        ├── app/
        │   ├── layout.tsx
        │   ├── globals.css
        │   ├── page.tsx                    # Homepage
        │   ├── (public)/                   # 4.1 Public Website
        │   │   ├── layout.tsx
        │   │   ├── tours/
        │   │   │   ├── page.tsx
        │   │   │   └── [id]/page.tsx
        │   │   ├── destinations/page.tsx
        │   │   ├── about/page.tsx
        │   │   └── contact/page.tsx
        │   ├── (auth)/
        │   │   ├── login/page.tsx
        │   │   └── register/page.tsx
        │   ├── (customer)/                 # 4.2 Customer Dashboard
        │   │   ├── layout.tsx
        │   │   ├── dashboard/page.tsx
        │   │   ├── profile/page.tsx
        │   │   ├── bookings/
        │   │   │   ├── page.tsx
        │   │   │   └── [id]/page.tsx
        │   │   ├── favorites/page.tsx
        │   │   ├── reviews/page.tsx
        │   │   └── security/page.tsx
        │   └── (admin)/                    # 4.3 Admin Dashboard
        │       ├── layout.tsx
        │       └── admin/
        │           ├── page.tsx
        │           ├── tours/...
        │           ├── bookings/page.tsx
        │           ├── customers/page.tsx
        │           ├── payments/page.tsx
        │           ├── coupons/page.tsx
        │           ├── countries/page.tsx
        │           ├── cities/page.tsx
        │           ├── destinations/page.tsx
        │           ├── categories/page.tsx
        │           ├── blog/page.tsx
        │           ├── users/page.tsx
        │           ├── roles/page.tsx
        │           └── settings/page.tsx
        ├── components/
        │   ├── layout/
        │   ├── tours/
        │   ├── bookings/
        │   └── ui/                       # shadcn komponentləri
        ├── hooks/
        ├── lib/
        │   └── api/                        # Backend API client
        └── types/
```

## Database cədvəlləri (Prisma-da modelləşdiriləcək)

| Cədvəl | Qeyd |
|--------|------|
| users | Rollar: Customer, Manager, Super Admin |
| countries → cities | Ölkə / şəhər |
| destinations | İstiqamətlər |
| categories | Tur kateqoriyaları |
| tours, tour_images, tour_dates | Tur məzmunu |
| bookings, booking_guests | Rezervasiya |
| payments | Simulyasiya |
| reviews, favorites | Müştəri əlaqəsi |
| coupons, coupon_usages | Endirim |
| blog_posts, company_settings | Admin əlavələri |

## Növbəti addım (1-ci həftə)

1. `backend/prisma/schema.prisma` — modelləri doldurun.
2. `npx prisma migrate dev` + `seed.ts`.
3. Minimum 5 CRUD API (məs: countries, categories, tours, destinations, cities).
4. GitHub repozitoriyası yaradıb ilk commit.