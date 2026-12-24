import { Router } from 'express';
import { asyncHandler } from '../../utils/async-handler.js';
import { validate } from '../../middlewares/validate.middleware.js';
import * as controller from './categories.controller.js';
import {
  categoryIdParamSchema,
  createCategorySchema,
  listCategoriesQuerySchema,
  updateCategorySchema
} from './categories.validation.js';

export const categoriesRoutes = Router();

categoriesRoutes.get(
  '/',
  validate({ query: listCategoriesQuerySchema }),
  asyncHandler(controller.list)
);
categoriesRoutes.get(
  '/:id',
  validate({ params: categoryIdParamSchema }),
  asyncHandler(controller.getById)
);
categoriesRoutes.post(
  '/',
  validate({ body: createCategorySchema }),
  asyncHandler(controller.create)
);
categoriesRoutes.put(
  '/:id',
  validate({ params: categoryIdParamSchema, body: updateCategorySchema }),
  asyncHandler(controller.update)
);
categoriesRoutes.delete(
  '/:id',
  validate({ params: categoryIdParamSchema }),
  asyncHandler(controller.remove)
);