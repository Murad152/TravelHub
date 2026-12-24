import { z } from 'zod';
import { paginationQuerySchema, uuidParamSchema } from '../../utils/validation-common.js';

export const listDestinationsQuerySchema = paginationQuerySchema.extend({
  countryId: z.string().uuid().optional(),
  cityId: z.string().uuid().optional(),
  isActive: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => (v === undefined ? undefined : v === 'true'))
});

export const destinationIdParamSchema = uuidParamSchema;

export const createDestinationSchema = z.object({
  name: z.string().trim().min(2).max(200),
  slug: z.string().trim().min(2).max(200).optional(),
  description: z.string().trim().optional(),
  imageUrl: z.string().url().max(500).optional(),
  countryId: z.string().uuid().optional(),
  cityId: z.string().uuid().optional(),
  isActive: z.boolean().optional()
});

export const updateDestinationSchema = createDestinationSchema.partial();