import { FastifyInstance } from 'fastify';
import { handleWebSocketConnection } from '../controllers/chatController';
import { authorization } from '../middleware/middleware';

export const wsRoute = (fastify: FastifyInstance) => {
  fastify.get('/ws', { websocket: true, preHandler: [authorization] }, (socket, request) =>
    handleWebSocketConnection(socket, request),
  );
};
