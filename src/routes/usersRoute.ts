import { FastifyInstance } from 'fastify';
import {
  getUserHandler,
  getUserLikesHandler,
  updateUserHandler,
  verifyUserHandler,
} from '../controllers/usersController';
import { authorization } from '../middleware/middleware';
import { UserUpdateInfo } from '@debflix/schema';

export const userRoutes = (fastify: FastifyInstance) => {
  fastify.get('/get', getUserHandler);
  fastify.get('/getLikes', { preHandler: [authorization] }, getUserLikesHandler);
  fastify.post<{ Body: UserUpdateInfo }>('/updateUser', updateUserHandler);
  fastify.get<{ Querystring: { token: string } }>('/verify', verifyUserHandler);
};
