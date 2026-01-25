import { FastifyInstance } from 'fastify';
import { addCategorySchema } from '@debflix/schema';
import { getByIdParamsSchema } from '@debflix/schema';
import { getByIdQuerySchema } from '@debflix/schema';
import {
  addCategoryHandler,
  getCategoriesHandler,
  getCategoryByIdHandler,
  deleteCategoryHandler,
  getCategoriesNamesHandler,
} from '../controllers/categoriesController';
import { authorization } from '../middleware/middleware';

export const categoriesRoute = (fastify: FastifyInstance) => {
  fastify.addHook('onRequest', authorization);

  return (
    fastify.post('/add', { schema: addCategorySchema }, addCategoryHandler),
    fastify.get('/getAll', getCategoriesHandler),
    fastify.get<{ Params: { id: string } }>('/get/:id', { schema: getByIdParamsSchema }, getCategoryByIdHandler),
    fastify.get('/getNames', getCategoriesNamesHandler),
    fastify.delete<{ Querystring: { id: string } }>('/delete', { schema: getByIdQuerySchema }, deleteCategoryHandler)
  );
};
