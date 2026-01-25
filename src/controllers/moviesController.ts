import { FastifyRequest, FastifyReply } from 'fastify';
import { moviesInput } from '@debflix/schema';
import { StatusCodes } from 'http-status-codes';

import {
  addMovie,
  getMovies,
  getMovieById,
  deleteMovie,
  getMoviesByCategory,
  getTopMovie,
  getSearchedMovie,
  checkIfMovieExist,
  getNumOfMovies,
  updateMovieLikes,
} from '../services/moviesServices';
import { handleRequest } from '../utils/handleRequest';
import { AppError } from '../utils/errors';

export const addMovieHandler = async (request: FastifyRequest<{ Body: moviesInput }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.CREATED, () => {
    addMovie(request.body);
    return { message: 'Movie created successfully' };
  });
};

export const getMoviesHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, getMovies);
};

export const getMovieByIdHandler = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    const movie =
      (await getMovieById(request.params.id)) ||
      (() => {
        throw new AppError('Movie not found', StatusCodes.NOT_FOUND);
      })();
    return movie;
  });
};

export const deleteMovieHandler = (request: FastifyRequest<{ Querystring: { id: string } }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.NO_CONTENT, () => {
    deleteMovie(request.query.id);
  });
};

export const getMoviesByCategoryHandler = async (
  request: FastifyRequest<{ Querystring: { category: string; page?: string; pageSize: string } }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    const { category, page, pageSize } = request.query;

    const allMovies = await getMoviesByCategory(category);
    const pageNumber = parseInt(page || '0');
    const start = pageNumber * Number(pageSize);
    const end = start + Number(pageSize);
    return allMovies.slice(start, end);
  });
};

export const getNumOfMoviesHandler = async (
  request: FastifyRequest<{ Querystring: { category: string } }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    const { category } = request.query;
    return await getNumOfMovies(category);
  });
};

export const getTopMovieHandler = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => await getTopMovie());
};

export const getSearchedMovieHandler = async (
  request: FastifyRequest<{ Querystring: { title: string } }>,
  reply: FastifyReply,
) => {
  const { title } = request.query;
  return handleRequest(reply, StatusCodes.OK, () => getSearchedMovie(title));
};

export const checkIfMovieExistHandler = async (
  request: FastifyRequest<{ Querystring: { title: string } }>,
  reply: FastifyReply,
) => {
  const { title } = request.query;
  return handleRequest(reply, StatusCodes.OK, () => checkIfMovieExist(title));
};

export const handleMovieLikes = async (
  request: FastifyRequest<{ Querystring: { movieId: string } }>,
  reply: FastifyReply,
) => {
  const { movieId } = request.query;
  const user = request.user as { id: string };
  const { id } = user;
  return handleRequest(reply, StatusCodes.OK, () => updateMovieLikes(movieId, id));
};
