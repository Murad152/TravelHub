import type { Request, Response } from 'express';
import { getIdParam } from '../../utils/route-params.js';
import * as toursService from './tours.service.js';

export async function list(req: Request, res: Response) {
  res.json(await toursService.listTours(req.query as never));
}

export async function featured(_req: Request, res: Response) {
  const data = await toursService.listFeaturedTours();
  res.json({ data });
}

export async function getById(req: Request, res: Response) {
  res.json(await toursService.getTourById(getIdParam(req.params)));
}

export async function create(req: Request, res: Response) {
  const tour = await toursService.createTour(req.body);
  res.status(201).json(tour);
}

export async function update(req: Request, res: Response) {
  res.json(await toursService.updateTour(getIdParam(req.params), req.body));
}

export async function remove(req: Request, res: Response) {
  await toursService.deleteTour(getIdParam(req.params));
  res.status(204).send();
}