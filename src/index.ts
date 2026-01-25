import fastify from 'fastify';
import cors from '@fastify/cors';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import path from 'path';
import { validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import fastifyJwt from '@fastify/jwt';
import { fastifyCookie } from '@fastify/cookie';
import fastifyWebsocket from '@fastify/websocket';
import { movieRoutes } from './routes/moviesRoute';
import { categoriesRoute } from './routes/categoriesRoute';
import { actorRoutes } from './routes/actorsRoutes';
import { connectToDB } from './mongo/db';
import { userRoutes } from './routes/usersRoute';
import { authRoutes } from './routes/authRoutes';
import { connectToRedis } from './redis/redis';
import { wsRoute } from './routes/chatRoutes';
import { generateFakeData } from './utils/faker/generateAllData';

const start = async () => {
  const app = fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();
  app.setValidatorCompiler(validatorCompiler);
  try {
    await connectToDB();
    await connectToRedis();

    // generateFakeData(30);

    await app.register(cors, { origin: process.env.DEBFLIX_URL, credentials: true });

    await app.register(fastifySwagger, {
      mode: 'static',
      specification: {
        path: path.join(__dirname, '../swagger.yaml'),
        baseDir: __dirname,
      },
    });

    await app.register(fastifySwaggerUi, { routePrefix: '/docs' });

    await app.register(fastifyWebsocket);
    app.register(fastifyCookie);
    app.register(fastifyJwt, {
      secret: process.env.SECRET_KEY!,
    });

    app.register(userRoutes, { prefix: '/users' });
    app.register(movieRoutes, { prefix: '/movies' });
    app.register(categoriesRoute, { prefix: '/categories' });
    app.register(actorRoutes, { prefix: '/actors' });
    app.register(authRoutes);
    app.register(wsRoute);

    app.listen({ port: 3000, host: '0.0.0.0' }, (err, address) => {
      if (err) {
        app.log.error(err);
        process.exit(1);
      }
      app.log.info(`Server listening at ${address}`);
    });
  } catch (error) {
    app.log.error('Failed to start server:');
    app.log.error(error);
    process.exit(1);
  }
};

start();
