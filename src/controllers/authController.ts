import { FastifyReply, FastifyRequest } from 'fastify';
import { StatusCodes } from 'http-status-codes';

import { handleRequest } from '../utils/handleRequest';
import { login, signOut } from '../services/authServices';
import { getUser } from '../services/usersService';

export const loginHandler = async (
  request: FastifyRequest<{ Body: { personalNumber: string } }>,
  reply: FastifyReply,
) => {
  return handleRequest(reply, StatusCodes.OK, async () => await login(request.body.personalNumber, reply));
};

export const logOutHandler = (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    await signOut(reply);
  });
};

export const handleGetUser = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    const user = request.user as { id: string; personalNumber: string };
    const { id } = user;
    return await getUser(id);
  });
};
