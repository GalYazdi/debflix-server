import { rooms } from '../controllers/chatController';
import { redis } from '../redis/redis';
import WebSocket from 'ws';

const MESSAGES_PER_PAGE = 10;

export const addSocketToRoom = (roomId: string, socket: WebSocket) => {

  !rooms.has(roomId) && rooms.set(roomId, new Set())
  const room = rooms.get(roomId);

  if (room?.has(socket)) {
    return;
  }

  rooms.get(roomId)?.add(socket);
};

export const deleteSocketFromRoom = (roomId: string, socket: WebSocket) => {
  const room = rooms.get(roomId);

  if (!room) return;

  room?.delete(socket);

  room.size === 0 && rooms.delete(roomId)
};

export const broadcastAllMessages = async (roomId: string, socket: WebSocket, offset: string) => {
  const room = rooms.get(roomId);

  if (!room) return;
  const start = Number(offset);
  const end = Number(offset) + MESSAGES_PER_PAGE - 1;

  const messages = await redis.lRange(`room:${roomId}:messages`, start, end);
  const parsedMessages = messages.map((message) => JSON.parse(message));
  const allMessagesCount = await redis.lLen(`room:${roomId}:messages`);

  if (room.has(socket) && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'messages', messages: parsedMessages }));
    socket.send(JSON.stringify({ type: 'count', totalMessages: allMessagesCount }));
  }
};

export const broadCastMessage = async (roomId: string) => {
  const room = rooms.get(roomId);

  if (!room) return;
  const message = await redis.lRange(`room:${roomId}:messages`, 0, 0);
  const parsedMessages = message.map((msg) => JSON.parse(msg));

  for (const client of room) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ message: parsedMessages }));
    }
  }
};
