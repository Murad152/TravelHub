import { prisma } from '../../config/database.js';
import { AppError } from '../../utils/app-error.js';
import { getPagination, paginationMeta } from '../../utils/pagination.js';
import { toSlug } from '../../utils/slug.js';

export async function listCities(query: {
  page?: number;
  limit?: number;
  search?: string;
  countryId?: string;
}) {
  const { page, limit, skip, take } = getPagination(query);

  const where = {
    ...(query.countryId ? { countryId: query.countryId } : {}),
    ...(query.search
      ? { name: { contains: query.search, mode: 'insensitive' as const } }
      : {})
  };

  const [data, total] = await Promise.all([
    prisma.city.findMany({
      where,
      skip,
      take,
      orderBy: { name: 'asc' },
      include: { country: { select: { id: true, name: true, code: true } } }
    }),
    prisma.city.count({ where })
  ]);

  return { data, meta: paginationMeta(total, page, limit) };
}

export async function getCityById(id: string) {
  const city = await prisma.city.findUnique({
    where: { id },
    include: { country: true }
  });
  if (!city) throw new AppError(404, 'City not found');
  return city;
}

export async function createCity(input: {
  countryId: string;
  name: string;
  slug?: string;
}) {
  const country = await prisma.country.findUnique({ where: { id: input.countryId } });
  if (!country) throw new AppError(400, 'Invalid countryId');

  return prisma.city.create({
    data: {
      countryId: input.countryId,
      name: input.name,
      slug: input.slug ?? toSlug(input.name)
    }
  });
}

export async function updateCity(
  id: string,
  input: Partial<{ countryId: string; name: string; slug: string }>
) {
  await getCityById(id);
  if (input.countryId) {
    const country = await prisma.country.findUnique({ where: { id: input.countryId } });
    if (!country) throw new AppError(400, 'Invalid countryId');
  }

  return prisma.city.update({
    where: { id },
    data: {
      ...input,
      ...(input.name && !input.slug ? { slug: toSlug(input.name) } : {})
    }
  });
}

export async function deleteCity(id: string) {
  await getCityById(id);
  await prisma.city.delete({ where: { id } });
}