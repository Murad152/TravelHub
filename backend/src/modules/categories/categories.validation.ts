import { z } from 'zod';
import { paginationQuerySchema, uuidParamSchema } from '../../utils/validation-common.js';

export const listCategoriesQuerySchema = paginationQuerySchema;
export const categoryIdParamSchema = uuidParamSchema;

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().max(2000).optional()
});

export const updateCategorySchema = createCategorySchema.partial();