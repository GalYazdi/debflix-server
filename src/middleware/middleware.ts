import { FastifyReply, FastifyRequest } from 'fastify';
import { handleRequest } from '../utils/handleRequest';
import { StatusCodes } from 'http-status-codes';

export const authorization = async (request: FastifyRequest, reply: FastifyReply) => {
  return handleRequest(reply, StatusCodes.OK, async () => {
    const token = request.cookies?.token;

    if (!token) {
      return reply.code(401).send({ error: 'Unauthorized' });
    }

    request.headers.authorization = `Bearer ${token}`;
    try {
      await request.jwtVerify();
    } catch (error) {
      return reply.code(403).header('Content-Type', 'text/plain').send(`
          Access to ${request.url} was denied
          You don't have authorization to view this page.
          HTTP ERROR 403
        `);
    }
  });
};
