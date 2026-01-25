import { FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';
import { actorsInput } from '@debflix/schema';

import { addActor, getActors, getActorById, deleteActor, getNumberOfActors } from '../services/actorsServices';

import { handleRequest } from '../utils/handleRequest';
import { AppError } from '../utils/errors';

export const addActorHandler = async (request: FastifyRequest<{ Body: actorsInput }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.CREATED, () => {
    addActor({ ...request.body, birthDate: new Date(request.body.birthDate) });
    return { message: 'Actor created Successfully' };
  });
};

export const getActorsHandler = (request: FastifyRequest, reply: FastifyReply) => {
  handleRequest(reply, StatusCodes.OK, () => getActors);
};

export const getNumOfActorsHandler = (request: FastifyRequest, reply: FastifyReply) => {
  handleRequest(reply, StatusCodes.OK, async () => {
    const actors = await getNumberOfActors();
    return Math.ceil(actors / 5);
  });
};

export const getActorsByPageHandler = (
  request: FastifyRequest<{ Querystring: { page?: string } }>,
  reply: FastifyReply,
) => {
  handleRequest(reply, StatusCodes.OK, async () => {
    const { page } = request.query;

    const allActors = await getActors();
    const pageSize = 5;
    const step = 5;
    const pageNumber = parseInt(page || '0');
    const start = pageNumber * step;
    const end = start + pageSize;

    return allActors.slice(start, end);
  });
};

export const getActorByIdHandler = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, () => {
    const actor =
      getActorById(request.params.id) ||
      (() => {
        throw new AppError('Actor not found', StatusCodes.NOT_FOUND);
      })();

    return actor;
  });
};

export const deleteActorHandler = (request: FastifyRequest<{ Querystring: { id: string } }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.NO_CONTENT, () => {
    deleteActor(request.query.id);
  });
};
