import { FastifyReply, FastifyRequest } from 'fastify';
import { handleRequest } from '../utils/handleRequest';
import { StatusCodes } from 'http-status-codes';
import { getUser, getUserLikes, updateUser } from '../services/usersService';
import { UserUpdateInfo } from '@debflix/schema';
import { authorization } from '../middleware/middleware';

export const getUserHandler = (request: FastifyRequest<{ Querystring: { userId: string } }>, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, () => getUser(request.query.userId));
};
export const getUserLikesHandler = (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.user as { id: string };
  return handleRequest(reply, StatusCodes.OK, () => getUserLikes(id));
};

export const updateUserHandler = (
  request: FastifyRequest<{ Body: UserUpdateInfo }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.OK, () => {
    const { firstName, lastName, birthDate, _id } = request.body;
    updateUser(firstName, lastName, birthDate, _id);
  });
};

export const verifyUserHandler = async (
  request: FastifyRequest<{ Querystring: { token: string } }>,
  reply: FastifyReply,
) => {
  const token = request.query.token;
  if (request.cookies) {
    request.cookies.token = token;
  }
  return await authorization(request, reply);
};
