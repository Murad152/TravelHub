import type { Request, Response } from 'express';
import { getIdParam } from '../../utils/route-params.js';
import * as countriesService from './countries.service.js';

export async function list(req: Request, res: Response) {
  const result = await countriesService.listCountries(req.query as never);
  res.json(result);
}

export async function getById(req: Request, res: Response) {
  const country = await countriesService.getCountryById(getIdParam(req.params));
  res.json(country);
}

export async function create(req: Request, res: Response) {
  const country = await countriesService.createCountry(req.body);
  res.status(201).json(country);
}

export async function update(req: Request, res: Response) {
  const country = await countriesService.updateCountry(getIdParam(req.params), req.body);
  res.json(country);
}

export async function remove(req: Request, res: Response) {
  await countriesService.deleteCountry(getIdParam(req.params));
  res.status(204).send();
}