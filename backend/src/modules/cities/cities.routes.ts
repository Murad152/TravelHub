import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './cities.controller.js';
import {
  cityIdParamSchema,
  createCitySchema,
  listCitiesQuerySchema,
  updateCitySchema
} from './cities.validation.js';

export const citiesRoutes = Router();

citiesRoutes.get(
  '/',
  validate({ query: listCitiesQuerySchema }),
  asyncHandler(controller.list)
);
citiesRoutes.get(
  '/:id',
  validate({ params: cityIdParamSchema }),
  asyncHandler(controller.getById)
);
citiesRoutes.post(
  '/',
  validate({ body: createCitySchema }),
  asyncHandler(controller.create)
);
citiesRoutes.put(
  '/:id',
  validate({ params: cityIdParamSchema, body: updateCitySchema }),
  asyncHandler(controller.update)
);
citiesRoutes.delete(
  '/:id',
  validate({ params: cityIdParamSchema }),
  asyncHandler(controller.remove)
);