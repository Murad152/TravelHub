import { Router } from 'express';
import { countriesRoutes } from '../modules/countries/countries.routes.js';
import { categoriesRoutes } from '../modules/categories/categories.routes.js';
import { citiesRoutes } from '../modules/cities/cities.routes.js';
import { destinationsRoutes } from '../modules/destinations/destinations.routes.js';
import { toursRoutes } from '../modules/tours/tours.routes.js';

export const apiRouter = Router();

apiRouter.get('/', (_req, res) => {
  res.json({
    name: 'TravelHub API',
    version: 'v1',
    resources: [
      '/countries',
      '/categories',
      '/cities',
      '/destinations',
      '/tours',
      '/tours/featured'
    ]
  });
});

apiRouter.use('/countries', countriesRoutes);
apiRouter.use('/categories', categoriesRoutes);
apiRouter.use('/cities', citiesRoutes);
apiRouter.use('/destinations', destinationsRoutes);
apiRouter.use('/tours', toursRoutes);