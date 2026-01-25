import { FastifyRequest, FastifyReply } from 'fastify';
import { categoriesInput } from '@debflix/schema';
import { StatusCodes } from 'http-status-codes';

import {
  addCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
  getCategoriesNames,
} from '../services/categoriesServices';
import { handleRequest } from '../utils/handleRequest';
import { AppError } from '../utils/errors';

export const addCategoryHandler = async (request: FastifyRequest<{ Body: categoriesInput }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.CREATED, () => {
    addCategory({ ...request.body });
    return { message: 'Category added successfully' };
  });
};

export const getCategoriesHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, getCategories);
};

export const getCategoriesNamesHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => await getCategoriesNames());
};

export const getCategoryByIdHandler = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.OK, () => {
    const category =
      getCategoryById(request.params.id) ||
      (() => {
        throw new AppError('Category not found', StatusCodes.NOT_FOUND);
      })();

    return category;
  });
};

export const deleteCategoryHandler = async (
  request: FastifyRequest<{ Querystring: { id: string } }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.NO_CONTENT, () => {
    deleteCategory(request.query.id);
  });
};
