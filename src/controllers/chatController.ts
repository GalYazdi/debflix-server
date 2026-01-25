import { FastifyRequest } from 'fastify';
import WebSocket from 'ws';
import { redis } from '../redis/redis';
import {
  addSocketToRoom,
  broadcastAllMessages,
  broadCastMessage,
  deleteSocketFromRoom,
} from '../services/chatServices';

type roomMap = Map<string, Set<WebSocket>>;
export const rooms: roomMap = new Map();

interface Query {
  roomId: string;
  offset: string;
}

interface msgPayload {
  room: string;
  offset: string;
  type: string;
}

export const handleWebSocketConnection = (socket: WebSocket, request: FastifyRequest) => {
  const { roomId, offset } = request.query as Query;
  addSocketToRoom(roomId, socket);
  broadcastAllMessages(roomId, socket, offset);

  socket.on('message', async (message: string) => {
    const msg: msgPayload = JSON.parse(message);
    // in case of load more is clicked
    if (msg.type === `broadcastAll`) {
      const roomId = msg.room;
      const offset = msg.offset;
      broadcastAllMessages(roomId, socket, offset);
    }
    // message sent
    else {
      redis.lPush(`room:${roomId}:messages`, JSON.stringify(msg));
      broadCastMessage(roomId);
    }
  });

  socket.on('close', () => deleteSocketFromRoom(roomId, socket));
};
