import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { PrismaClientInitializationError } from '@prisma/client/runtime/library';
import { AppError } from '../utils/app-error.js';

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction) {
  next(new AppError(404, 'Route not found'));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      message: err.message,
      ...(err.details !== undefined ? { details: err.details } : {})
    });
    return;
  }

  if (err instanceof PrismaClientInitializationError) {
    res.status(503).json({
      message:
        'Database connection failed. Start PostgreSQL and check DATABASE_URL in backend/.env'
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ message: 'Record already exists' });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({ message: 'Record not found' });
      return;
    }
    if (err.code === 'P2003') {
      res.status(409).json({ message: 'Related records prevent this operation' });
      return;
    }
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
}