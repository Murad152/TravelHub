# TravelHub API

Base URL: `/api/v1`

## Authentication

| Method | Endpoint | Qeyd |
|--------|----------|------|
| POST | `/auth/register` | Qeydiyyat |
| POST | `/auth/login` | Giriş |
| POST | `/auth/logout` | Çıxış |
| GET | `/auth/me` | Cari istifadəçi |
| POST | `/auth/forgot-password` | Şifrə bərpası |
| POST | `/auth/reset-password` | Yeni şifrə |

## Tours

| Method | Endpoint | Qeyd |
|--------|----------|------|
| GET | `/tours` | Siyahı (search, filter, pagination) |
| GET | `/tours/featured` | Seçilmiş turlar |
| GET | `/tours/:id` | Detal |
| POST | `/tours` | Yarat (Manager+) |
| PUT | `/tours/:id` | Yenilə |
| DELETE | `/tours/:id` | Sil |

## Destinations

CRUD: `GET/POST/PUT/DELETE /destinations`, `GET /destinations/:id`

## Bookings

| Method | Endpoint |
|--------|----------|
| GET | `/bookings` |
| GET | `/bookings/:id` |
| POST | `/bookings` |
| PATCH | `/bookings/:id/cancel` |
| PATCH | `/bookings/:id/status` |

## Digər modullar

- `/payments`
- `/reviews`
- `/favorites`
- `/coupons`
- `/customers`
- `/dashboard/statistics`
- `/users`, `/roles`
- `/countries`, `/cities`, `/categories`
- `/blog-posts`
- `/company-settings`

Postman kolleksiyası: `docs/postman/TravelHub.postman_collection.json`