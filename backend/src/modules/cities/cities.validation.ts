import { z } from 'zod';
import { paginationQuerySchema, uuidParamSchema } from '../../utils/validation-common.js';

export const listCitiesQuerySchema = paginationQuerySchema.extend({
  countryId: z.string().uuid().optional()
});

export const cityIdParamSchema = uuidParamSchema;

export const createCitySchema = z.object({
  countryId: z.string().uuid(),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).optional()
});

export const updateCitySchema = createCitySchema.partial();