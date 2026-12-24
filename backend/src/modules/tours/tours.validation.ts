import { z } from 'zod';
import { paginationQuerySchema, uuidParamSchema } from '../../utils/validation-common.js';

const sortBySchema = z.enum(['price_asc', 'price_desc', 'newest']).optional();

export const listToursQuerySchema = paginationQuerySchema.extend({
  categoryId: z.string().uuid().optional(),
  cityId: z.string().uuid().optional(),
  countryId: z.string().uuid().optional(),
  destinationId: z.string().uuid().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  isActive: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => (v === undefined ? undefined : v === 'true')),
  isFeatured: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => (v === undefined ? undefined : v === 'true')),
  sortBy: sortBySchema
});

export const tourIdParamSchema = uuidParamSchema;

export const createTourSchema = z.object({
  title: z.string().trim().min(3).max(250),
  slug: z.string().trim().min(2).max(250).optional(),
  shortDescription: z.string().trim().max(500).optional(),
  description: z.string().trim().min(10),
  basePrice: z.coerce.number().positive(),
  durationDays: z.coerce.number().int().positive(),
  categoryId: z.string().uuid(),
  cityId: z.string().uuid(),
  destinationId: z.string().uuid().optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional()
});

export const updateTourSchema = createTourSchema.partial();