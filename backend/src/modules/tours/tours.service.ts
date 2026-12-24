import { Prisma } from '@prisma/client';
import { prisma } from '../../config/database.js';
import { AppError } from '../../utils/app-error.js';
import { getPagination, paginationMeta } from '../../utils/pagination.js';
import { toSlug } from '../../utils/slug.js';

const tourInclude = {
  category: { select: { id: true, name: true, slug: true } },
  city: {
    select: {
      id: true,
      name: true,
      slug: true,
      country: { select: { id: true, name: true, code: true } }
    }
  },
  destination: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { sortOrder: 'asc' as const } }
};

export async function listTours(query: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  cityId?: string;
  countryId?: string;
  destinationId?: string;
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  sortBy?: 'price_asc' | 'price_desc' | 'newest';
}) {
  const { page, limit, skip, take } = getPagination(query);

  const where: Prisma.TourWhereInput = {
    ...(query.categoryId ? { categoryId: query.categoryId } : {}),
    ...(query.cityId ? { cityId: query.cityId } : {}),
    ...(query.destinationId ? { destinationId: query.destinationId } : {}),
    ...(query.countryId ? { city: { countryId: query.countryId } } : {}),
    ...(query.isActive !== undefined ? { isActive: query.isActive } : {}),
    ...(query.isFeatured !== undefined ? { isFeatured: query.isFeatured } : {}),
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: 'insensitive' } },
            { description: { contains: query.search, mode: 'insensitive' } }
          ]
        }
      : {}),
    ...(query.minPrice !== undefined || query.maxPrice !== undefined
      ? {
          basePrice: {
            ...(query.minPrice !== undefined ? { gte: query.minPrice } : {}),
            ...(query.maxPrice !== undefined ? { lte: query.maxPrice } : {})
          }
        }
      : {})
  };

  let orderBy: Prisma.TourOrderByWithRelationInput = { createdAt: 'desc' };
  if (query.sortBy === 'price_asc') orderBy = { basePrice: 'asc' };
  if (query.sortBy === 'price_desc') orderBy = { basePrice: 'desc' };
  if (query.sortBy === 'newest') orderBy = { createdAt: 'desc' };

  const [data, total] = await Promise.all([
    prisma.tour.findMany({
      where,
      skip,
      take,
      orderBy,
      include: tourInclude
    }),
    prisma.tour.count({ where })
  ]);

  return { data, meta: paginationMeta(total, page, limit) };
}

export async function listFeaturedTours() {
  return prisma.tour.findMany({
    where: { isFeatured: true, isActive: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
    include: tourInclude
  });
}

export async function getTourById(id: string) {
  const tour = await prisma.tour.findUnique({
    where: { id },
    include: {
      ...tourInclude,
      dates: { orderBy: { startDate: 'asc' } }
    }
  });
  if (!tour) throw new AppError(404, 'Tour not found');
  return tour;
}

export async function createTour(input: {
  title: string;
  slug?: string;
  shortDescription?: string;
  description: string;
  basePrice: number;
  durationDays: number;
  categoryId: string;
  cityId: string;
  destinationId?: string;
  isActive?: boolean;
  isFeatured?: boolean;
}) {
  return prisma.tour.create({
    data: {
      title: input.title,
      slug: input.slug ?? toSlug(input.title),
      shortDescription: input.shortDescription,
      description: input.description,
      basePrice: input.basePrice,
      durationDays: input.durationDays,
      categoryId: input.categoryId,
      cityId: input.cityId,
      destinationId: input.destinationId,
      isActive: input.isActive ?? true,
      isFeatured: input.isFeatured ?? false
    },
    include: tourInclude
  });
}

export async function updateTour(
  id: string,
  input: Partial<{
    title: string;
    slug: string;
    shortDescription: string;
    description: string;
    basePrice: number;
    durationDays: number;
    categoryId: string;
    cityId: string;
    destinationId: string;
    isActive: boolean;
    isFeatured: boolean;
  }>
) {
  await getTourById(id);
  return prisma.tour.update({
    where: { id },
    data: {
      ...input,
      ...(input.title && !input.slug ? { slug: toSlug(input.title) } : {})
    },
    include: tourInclude
  });
}

export async function deleteTour(id: string) {
  await getTourById(id);
  await prisma.tour.delete({ where: { id } });
}