import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './countries.controller.js';
import {
  countryIdParamSchema,
  createCountrySchema,
  listCountriesQuerySchema,
  updateCountrySchema
} from './countries.validation.js';

export const countriesRoutes = Router();

countriesRoutes.get(
  '/',
  validate({ query: listCountriesQuerySchema }),
  asyncHandler(controller.list)
);
countriesRoutes.get(
  '/:id',
  validate({ params: countryIdParamSchema }),
  asyncHandler(controller.getById)
);
countriesRoutes.post(
  '/',
  validate({ body: createCountrySchema }),
  asyncHandler(controller.create)
);
countriesRoutes.put(
  '/:id',
  validate({ params: countryIdParamSchema, body: updateCountrySchema }),
  asyncHandler(controller.update)
);
countriesRoutes.delete(
  '/:id',
  validate({ params: countryIdParamSchema }),
  asyncHandler(controller.remove)
);