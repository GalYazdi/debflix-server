import { FastifyInstance } from 'fastify';
import { actorsInput, addActorSchema } from '@debflix/schema';
import { getByIdParamsSchema } from '@debflix/schema';
import { getByIdQuerySchema } from '@debflix/schema';
import {
  addActorHandler,
  getActorsHandler,
  getActorByIdHandler,
  deleteActorHandler,
  getActorsByPageHandler,
  getNumOfActorsHandler,
} from '../controllers/actorsController';
import { authorization } from '../middleware/middleware';

export const actorRoutes = (fastify: FastifyInstance) => {
  fastify.addHook('onRequest', async (request, reply) => {
    if (request.method === 'DELETE') {
      console.log('Method:', request.method);
      console.log('URL:', request.url);
      console.log('Query:', request.query);
    }
  });
  fastify.addHook('onRequest', authorization);

  fastify.post<{ Body: actorsInput }>('/add', { schema: addActorSchema }, addActorHandler);
  fastify.get('/getAll', getActorsHandler);
  fastify.get<{ Params: { id: string } }>(
    '/get/:id',
    { schema: getByIdParamsSchema, preHandler: [authorization] },
    getActorByIdHandler,
  );
  fastify.get<{ Querystring: { page: string } }>('/get', getActorsByPageHandler);
  fastify.get('/getNum', getNumOfActorsHandler);
  fastify.delete<{ Querystring: { id: string } }>('/delete', { schema: getByIdQuerySchema }, deleteActorHandler);
};
