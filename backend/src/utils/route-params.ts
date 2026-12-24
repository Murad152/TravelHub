import type { ParamsDictionary } from 'express-serve-static-core';
import { AppError } from './app-error.js';

export function getIdParam(params: ParamsDictionary): string {
  const id = params.id;
  if (typeof id !== 'string') {
    throw new AppError(400, 'Invalid id parameter');
  }
  return id;
}