import { createClient } from 'redis';
import { config } from 'dotenv';

config();

export const redis = createClient({
  url: process.env.REDIS_URL,
});

export const connectToRedis = async () => {
  try {
    await redis.connect();
    console.log('Connected to Redis');
  } catch (error) {
    console.error(error);
  }
};
