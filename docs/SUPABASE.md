# TravelHub — Supabase (PostgreSQL)

Backend **Prisma** ilə birbaşa Supabase Postgres-ə qoşulur. Frontend Supabase-ə getməməlidir (yalnız Express API).

## 1. Supabase layihəsi

1. [https://supabase.com/dashboard](https://supabase.com/dashboard) → **New project**
2. Region seç, **database password** təyin et (yadda saxla).
3. Layihə hazır olanda: **Project Settings → Database**

## 2. Connection string (Prisma üçün)

**Connect** düyməsindən URI götür.

- **Direct** işləyirsə: `postgresql://postgres:PAROL@db.REF.supabase.co:5432/postgres`
- **P1001** (serverə çatılmır) alırsansa — **Session pooler** (məsləhət, xüsusən Azərbaycanda/Windows-da):

```text
postgresql://postgres.REF:PAROL@aws-0-eu-west-1.pooler.supabase.com:5432/postgres
```

(`REF` = layihə ID, məs: `emlgxrvkqwgkqalxzfas`; region fərqlidirsə host `Connect`-dən kopyalanmalıdır.)

`[YOUR-PASSWORD]`-u öz parolunla əvəz et. Parolda `?`, `#`, `@` varsa [URL-encode](https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding) et.

## 3. `backend/.env`

```env
DATABASE_URL="postgresql://postgres:SENIN_PAROL@db.xxxxxxxxxxxx.supabase.co:5432/postgres?schema=public"
```

Digər dəyərlər `.env.example` ilə eyni qala bilər (`PORT`, `JWT_SECRET`, `CORS_ORIGIN`).

> **Qeyd:** Pooler (6543) + `pgbouncer` ilə işləmək istəsən, Prisma-da əlavə `directUrl` lazımdır. 1-ci həftə üçün **yalnız Direct** tövsiyə olunur.

## 4. Cədvəlləri yaratmaq və seed

```powershell
cd C:\Users\Owner\Desktop\TravelHub\backend
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

## P1001 — “Can't reach database server”

1. Layihə tam hazırdırmı? Dashboard-da gözləmə bitənə qədər gözlə.
2. **Connect** → əvvəl **Direct**, alınmazsa **Session pooler** URI sınayın (`aws-0-eu-west-1.pooler.supabase.com:5432`, user `postgres.emlgxrvkqwgkqalxzfas`).
3. **Project Settings → Database → Network** — IP məhdudiyyəti varsa, öz IP-ni əlavə et və ya müvəqqəti açıq saxla.
4. Migration alınmazsa: **SQL Editor** → `backend/prisma/migrations/20251220103000_init/migration.sql` məzmununu yapışdırıb **Run**.

## 5. Yoxlama

- [http://localhost:4000/health](http://localhost:4000/health)
- [http://localhost:4000/api/v1/tours](http://localhost:4000/api/v1/tours)

Supabase **Table Editor**-də `countries`, `tours` və s. görünməlidir.

## Təhlükəsizlik

- `DATABASE_URL` **heç vaxt** GitHub-a commit etmə (`.gitignore`-da `.env` var).
- Supabase **service_role** açarını yalnız serverdə saxla; bu layihədə hələ lazım deyil.