import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './destinations.controller.js';
import {
  createDestinationSchema,
  destinationIdParamSchema,
  listDestinationsQuerySchema,
  updateDestinationSchema
} from './destinations.validation.js';

export const destinationsRoutes = Router();

destinationsRoutes.get(
  '/',
  validate({ query: listDestinationsQuerySchema }),
  asyncHandler(controller.list)
);
destinationsRoutes.get(
  '/:id',
  validate({ params: destinationIdParamSchema }),
  asyncHandler(controller.getById)
);
destinationsRoutes.post(
  '/',
  validate({ body: createDestinationSchema }),
  asyncHandler(controller.create)
);
destinationsRoutes.put(
  '/:id',
  validate({ params: destinationIdParamSchema, body: updateDestinationSchema }),
  asyncHandler(controller.update)
);
destinationsRoutes.delete(
  '/:id',
  validate({ params: destinationIdParamSchema }),
  asyncHandler(controller.remove)
);