# 1-ci həftə — 5 CRUD API (hazırdır)

Backend işləyərkən (`npm run dev`) aşağıdakı endpointlər **tam CRUD** dəstəkləyir.

| # | Resurs | Prefix |
|---|--------|--------|
| 1 | Countries | `/api/v1/countries` |
| 2 | Categories | `/api/v1/categories` |
| 3 | Cities | `/api/v1/cities` |
| 4 | Destinations | `/api/v1/destinations` |
| 5 | Tours | `/api/v1/tours` |

## Ümumi qaydalar

- **Siyahı:** `GET` + `?page=1&limit=10&search=...`
- **Yarat:** `POST` + JSON body → **201**
- **Tək:** `GET /:id`
- **Yenilə:** `PUT /:id` + JSON
- **Sil:** `DELETE /:id` → **204**

Kod: `backend/src/modules/{countries|categories|cities|destinations|tours}/`

## Nümunə — Countries

```http
GET    http://localhost:4000/api/v1/countries
POST   http://localhost:4000/api/v1/countries
       { "name": "Gürcüstan", "code": "GE" }
GET    http://localhost:4000/api/v1/countries/{uuid}
PUT    http://localhost:4000/api/v1/countries/{uuid}
       { "name": "Gürcüstan" }
DELETE http://localhost:4000/api/v1/countries/{uuid}
```

## Tours — əlavə

```http
GET http://localhost:4000/api/v1/tours/featured
GET http://localhost:4000/api/v1/tours?categoryId=...&cityId=...&minPrice=50&maxPrice=500&sortBy=price_asc
```

**POST /tours** body (mövcud category + city uuid-ləri lazımdır — `GET /countries`, `GET /cities` ilə götür):

```json
{
  "title": "Qəbələ turu",
  "description": "Təfərrüatlı tur təsviri ən azı 10 simvol.",
  "basePrice": 120,
  "durationDays": 2,
  "categoryId": "UUID",
  "cityId": "UUID",
  "isActive": true,
  "isFeatured": false
}
```

## Postman

Import: `docs/postman/TravelHub-Week1-CRUD.postman_collection.json`

## Müəllimə göstərmək

1. `GET /health` → ok  
2. `GET /api/v1/tours` → seed məlumatı  
3. Bir resursda `POST` → `GET` → `PUT` → `DELETE` (məs. countries)