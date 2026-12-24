import { z } from 'zod';
import { paginationQuerySchema, uuidParamSchema } from '../../utils/validation-common.js';

export const listCountriesQuerySchema = paginationQuerySchema;

export const countryIdParamSchema = uuidParamSchema;

export const createCountrySchema = z.object({
  name: z.string().trim().min(2).max(120),
  code: z.string().trim().min(2).max(3).toUpperCase(),
  slug: z.string().trim().min(2).max(120).optional()
});

export const updateCountrySchema = createCountrySchema.partial();