# TravelHub — ERD

PostgreSQL cədvəl diaqramı (Prisma schema ilə uyğun).

```mermaid
erDiagram
  countries ||--o{ cities : has
  countries ||--o{ destinations : has
  cities ||--o{ tours : has
  cities ||--o{ destinations : has
  categories ||--o{ tours : has
  destinations ||--o{ tours : optional
  tours ||--o{ tour_images : has
  tours ||--o{ tour_dates : has
  users ||--o{ bookings : makes
  tour_dates ||--o{ bookings : for
  bookings ||--o{ booking_guests : includes
  bookings ||--o{ payments : has
  coupons ||--o{ bookings : optional
  users ||--o{ reviews : writes
  tours ||--o{ reviews : receives
  users ||--o{ favorites : saves
  tours ||--o{ favorites : in
```

PNG export üçün [dbdiagram.io](https://dbdiagram.io) və ya draw.io-da `backend/prisma/schema.prisma` əsasında çəkin və `docs/ERD.png` saxlayın.