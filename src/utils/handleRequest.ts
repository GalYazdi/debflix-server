import { FastifyReply } from 'fastify';
import { StatusCodes } from 'http-status-codes';
import { AppError } from './errors';

export const handleRequest = async (reply: FastifyReply, statusCode: number, callback: () => any | Promise<any>) => {
  try {
    const result = await callback();
    if (result !== undefined) {
      return reply.status(statusCode).send(result);
    }
  } catch (error) {
    console.error(error);
    const message = error instanceof AppError ? error.message : 'Unknown error';
    const status = error instanceof AppError ? error.statusCode : StatusCodes.INTERNAL_SERVER_ERROR;

    return reply.status(status).send({ error: message });
  }
};
