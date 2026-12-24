import { prisma } from '../../config/database.js';
import { AppError } from '../../utils/app-error.js';
import { getPagination, paginationMeta } from '../../utils/pagination.js';
import { toSlug } from '../../utils/slug.js';

type ListQuery = { page?: number; limit?: number; search?: string };

export async function listCountries(query: ListQuery) {
  const { page, limit, skip, take } = getPagination(query);
  const where = query.search
    ? {
        OR: [
          { name: { contains: query.search, mode: 'insensitive' as const } },
          { code: { contains: query.search, mode: 'insensitive' as const } }
        ]
      }
    : {};

  const [data, total] = await Promise.all([
    prisma.country.findMany({ where, skip, take, orderBy: { name: 'asc' } }),
    prisma.country.count({ where })
  ]);

  return { data, meta: paginationMeta(total, page, limit) };
}

export async function getCountryById(id: string) {
  const country = await prisma.country.findUnique({ where: { id } });
  if (!country) throw new AppError(404, 'Country not found');
  return country;
}

export async function createCountry(input: {
  name: string;
  code: string;
  slug?: string;
}) {
  return prisma.country.create({
    data: {
      name: input.name,
      code: input.code,
      slug: input.slug ?? toSlug(input.name)
    }
  });
}

export async function updateCountry(
  id: string,
  input: Partial<{ name: string; code: string; slug: string }>
) {
  await getCountryById(id);
  return prisma.country.update({
    where: { id },
    data: {
      ...input,
      ...(input.name && !input.slug ? { slug: toSlug(input.name) } : {})
    }
  });
}

export async function deleteCountry(id: string) {
  await getCountryById(id);
  await prisma.country.delete({ where: { id } });
}