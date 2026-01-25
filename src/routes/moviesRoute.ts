import { FastifyInstance, FastifyRequest } from 'fastify';
import { addMovieSchema, moviesInput } from '@debflix/schema';
import { getByIdParamsSchema } from '@debflix/schema';
import { getByIdQuerySchema } from '@debflix/schema';
import {
  addMovieHandler,
  getMoviesHandler,
  getMovieByIdHandler,
  deleteMovieHandler,
  getMoviesByCategoryHandler,
  getNumOfMoviesHandler,
  getTopMovieHandler,
  getSearchedMovieHandler,
  checkIfMovieExistHandler,
  handleMovieLikes,
} from '../controllers/moviesController';
import { authorization } from '../middleware/middleware';

export const movieRoutes = (fastify: FastifyInstance) => {
  fastify.addHook('onRequest', async (request, reply) => {
    console.log('New /movies request:');
    console.log('Method:', request.method);
    console.log('URL:', request.url);
    console.log('Headers:', request.headers);
    console.log('Params:', request.params);
    console.log('Query:', request.query);
  });
  fastify.addHook('onRequest', authorization);

  fastify.post<{ Body: moviesInput }>('/add', { schema: addMovieSchema }, addMovieHandler);
  fastify.get('/getAll', getMoviesHandler);
  fastify.get<{ Params: { id: string } }>('/get/:id', { schema: getByIdParamsSchema }, getMovieByIdHandler);
  fastify.get<{ Querystring: { category: string; page: string; pageSize: string } }>(
    '/get',
    getMoviesByCategoryHandler,
  );
  fastify.get<{ Querystring: { category: string } }>('/getNum', getNumOfMoviesHandler);
  fastify.get('/getTop', getTopMovieHandler);
  fastify.get<{ Querystring: { title: string } }>('/getSearched', getSearchedMovieHandler);
  fastify.get<{ Querystring: { title: string } }>('/findMovie', checkIfMovieExistHandler);
  fastify.post<{ Querystring: { movieId: string } }>('/likeMovie', handleMovieLikes);
  fastify.delete<{ Querystring: { id: string } }>('/delete', { schema: getByIdQuerySchema }, deleteMovieHandler);
};
