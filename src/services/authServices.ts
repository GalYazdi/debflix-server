import { findUserByPersonalNumber } from './usersService';
import { FastifyReply } from 'fastify';

export const login = async (personalNumber: string, reply: FastifyReply) => {
  const user = await findUserByPersonalNumber(personalNumber);

  if (!user) {
    return;
  }

  const token = await reply.jwtSign({ id: user._id, personalNumber: user.personalNumber });
  reply.setCookie('token', token, {
    httpOnly: true,
    path: '/',
    secure: true,
    sameSite: 'none',
    maxAge: 60 * 60 * 24,
  });
  return user;
};

export const signOut = async (reply: FastifyReply) => {
  reply.clearCookie('token', { path: '/' });
};


