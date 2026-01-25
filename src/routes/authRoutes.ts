import { FastifyInstance } from 'fastify';
import { handleGetUser, loginHandler, logOutHandler } from '../controllers/authController';
import { authorization } from '../middleware/middleware';

export const authRoutes = (fastify: FastifyInstance) => {
  fastify.post('/login', loginHandler);
  fastify.post('/logout', { preHandler: [authorization] }, logOutHandler);
  fastify.get('/getUser', { preHandler: [authorization] }, handleGetUser);
};
