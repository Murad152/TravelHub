import type { Request, Response } from 'express';
import { getIdParam } from '../../utils/route-params.js';
import * as citiesService from './cities.service.js';

export async function list(req: Request, res: Response) {
  res.json(await citiesService.listCities(req.query as never));
}

export async function getById(req: Request, res: Response) {
  res.json(await citiesService.getCityById(getIdParam(req.params)));
}

export async function create(req: Request, res: Response) {
  const city = await citiesService.createCity(req.body);
  res.status(201).json(city);
}

export async function update(req: Request, res: Response) {
  res.json(await citiesService.updateCity(getIdParam(req.params), req.body));
}

export async function remove(req: Request, res: Response) {
  await citiesService.deleteCity(getIdParam(req.params));
  res.status(204).send();
}