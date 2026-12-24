import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './tours.controller.js';
import {
  createTourSchema,
  listToursQuerySchema,
  tourIdParamSchema,
  updateTourSchema
} from './tours.validation.js';

export const toursRoutes = Router();

toursRoutes.get('/featured', asyncHandler(controller.featured));
toursRoutes.get(
  '/',
  validate({ query: listToursQuerySchema }),
  asyncHandler(controller.list)
);
toursRoutes.get(
  '/:id',
  validate({ params: tourIdParamSchema }),
  asyncHandler(controller.getById)
);
toursRoutes.post(
  '/',
  validate({ body: createTourSchema }),
  asyncHandler(controller.create)
);
toursRoutes.put(
  '/:id',
  validate({ params: tourIdParamSchema, body: updateTourSchema }),
  asyncHandler(controller.update)
);
toursRoutes.delete(
  '/:id',
  validate({ params: tourIdParamSchema }),
  asyncHandler(controller.remove)
);