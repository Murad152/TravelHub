import type { Request, Response } from 'express';
import { getIdParam } from '../../utils/route-params.js';
import * as categoriesService from './categories.service.js';

export async function list(req: Request, res: Response) {
  res.json(await categoriesService.listCategories(req.query as never));
}

export async function getById(req: Request, res: Response) {
  res.json(await categoriesService.getCategoryById(getIdParam(req.params)));
}

export async function create(req: Request, res: Response) {
  const category = await categoriesService.createCategory(req.body);
  res.status(201).json(category);
}

export async function update(req: Request, res: Response) {
  res.json(await categoriesService.updateCategory(getIdParam(req.params), req.body));
}

export async function remove(req: Request, res: Response) {
  await categoriesService.deleteCategory(getIdParam(req.params));
  res.status(204).send();
}