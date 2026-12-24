import { prisma } from '../../config/database.js';
import { AppError } from '../../utils/app-error.js';
import { getPagination, paginationMeta } from '../../utils/pagination.js';
import { toSlug } from '../../utils/slug.js';

export async function listCategories(query: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  const { page, limit, skip, take } = getPagination(query);
  const where = query.search
    ? { name: { contains: query.search, mode: 'insensitive' as const } }
    : {};

  const [data, total] = await Promise.all([
    prisma.category.findMany({ where, skip, take, orderBy: { name: 'asc' } }),
    prisma.category.count({ where })
  ]);

  return { data, meta: paginationMeta(total, page, limit) };
}

export async function getCategoryById(id: string) {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) throw new AppError(404, 'Category not found');
  return category;
}

export async function createCategory(input: {
  name: string;
  slug?: string;
  description?: string;
}) {
  return prisma.category.create({
    data: {
      name: input.name,
      slug: input.slug ?? toSlug(input.name),
      description: input.description
    }
  });
}

export async function updateCategory(
  id: string,
  input: Partial<{ name: string; slug: string; description: string }>
) {
  await getCategoryById(id);
  return prisma.category.update({
    where: { id },
    data: {
      ...input,
      ...(input.name && !input.slug ? { slug: toSlug(input.name) } : {})
    }
  });
}

export async function deleteCategory(id: string) {
  await getCategoryById(id);
  await prisma.category.delete({ where: { id } });
}