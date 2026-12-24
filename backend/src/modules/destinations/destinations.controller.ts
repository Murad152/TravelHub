import type { Request, Response } from 'express';
import { getIdParam } from '../../utils/route-params.js';
import * as destinationsService from './destinations.service.js';

export async function list(req: Request, res: Response) {
  res.json(await destinationsService.listDestinations(req.query as never));
}

export async function getById(req: Request, res: Response) {
  res.json(await destinationsService.getDestinationById(getIdParam(req.params)));
}

export async function create(req: Request, res: Response) {
  const destination = await destinationsService.createDestination(req.body);
  res.status(201).json(destination);
}

export async function update(req: Request, res: Response) {
  res.json(await destinationsService.updateDestination(getIdParam(req.params), req.body));
}

export async function remove(req: Request, res: Response) {
  await destinationsService.deleteDestination(getIdParam(req.params));
  res.status(204).send();
}