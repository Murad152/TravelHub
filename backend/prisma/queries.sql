-- TravelHub SQL tapşırıqları (tam siyahı 2-ci həftəyə qədər genişləndiriləcək)

-- 1) Hər ölkədə neçə tur var
SELECT c.id AS country_id,
       c.name AS country_name,
       COUNT(t.id)::int AS tour_count
FROM countries c
JOIN cities ci ON ci.country_id = c.id
JOIN tours t ON t.city_id = ci.id
GROUP BY c.id, c.name
ORDER BY tour_count DESC;

-- 2) Turların orta qiyməti
SELECT ROUND(AVG(base_price)::numeric, 2) AS average_tour_price
FROM tours
WHERE is_active = true;

-- 3) Tur tarixləri üzrə qalan boş yerlər
SELECT td.id AS tour_date_id,
       t.title AS tour_title,
       td.start_date,
       td.capacity - td.reserved_seats AS seats_remaining
FROM tour_dates td
JOIN tours t ON t.id = td.tour_id
WHERE td.start_date >= CURRENT_DATE
ORDER BY td.start_date;