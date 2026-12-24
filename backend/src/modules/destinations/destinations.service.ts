import { prisma } from '../../config/database.js';
import { AppError } from '../../utils/app-error.js';
import { getPagination, paginationMeta } from '../../utils/pagination.js';
import { toSlug } from '../../utils/slug.js';

export async function listDestinations(query: {
  page?: number;
  limit?: number;
  search?: string;
  countryId?: string;
  cityId?: string;
  isActive?: boolean;
}) {
  const { page, limit, skip, take } = getPagination(query);

  const where = {
    ...(query.countryId ? { countryId: query.countryId } : {}),
    ...(query.cityId ? { cityId: query.cityId } : {}),
    ...(query.isActive !== undefined ? { isActive: query.isActive } : {}),
    ...(query.search
      ? { name: { contains: query.search, mode: 'insensitive' as const } }
      : {})
  };

  const [data, total] = await Promise.all([
    prisma.destination.findMany({
      where,
      skip,
      take,
      orderBy: { name: 'asc' },
      include: {
        country: { select: { id: true, name: true } },
        city: { select: { id: true, name: true } }
      }
    }),
    prisma.destination.count({ where })
  ]);

  return { data, meta: paginationMeta(total, page, limit) };
}

export async function getDestinationById(id: string) {
  const destination = await prisma.destination.findUnique({
    where: { id },
    include: { country: true, city: true }
  });
  if (!destination) throw new AppError(404, 'Destination not found');
  return destination;
}

export async function createDestination(input: {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  countryId?: string;
  cityId?: string;
  isActive?: boolean;
}) {
  return prisma.destination.create({
    data: {
      name: input.name,
      slug: input.slug ?? toSlug(input.name),
      description: input.description,
      imageUrl: input.imageUrl,
      countryId: input.countryId,
      cityId: input.cityId,
      isActive: input.isActive ?? true
    }
  });
}

export async function updateDestination(
  id: string,
  input: Partial<{
    name: string;
    slug: string;
    description: string;
    imageUrl: string;
    countryId: string;
    cityId: string;
    isActive: boolean;
  }>
) {
  await getDestinationById(id);
  return prisma.destination.update({
    where: { id },
    data: {
      ...input,
      ...(input.name && !input.slug ? { slug: toSlug(input.name) } : {})
    }
  });
}

export async function deleteDestination(id: string) {
  await getDestinationById(id);
  await prisma.destination.delete({ where: { id } });
}