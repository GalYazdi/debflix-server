import { faker } from '@faker-js/faker';
import { ObjectId } from 'mongodb';
import { actorsInput } from '@debflix/schema';
import { getRandomMovies } from './fakeHelpers';
import { actorsCollection } from '../../mongo/db';

const fakeActorData = async (): Promise<actorsInput> => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  gender: faker.person.gender(),
  birthDate: faker.date.birthdate(),
  movies: await getRandomMovies(),
});

export const generateFakeActors = async (amount: number) => {
  const fakeActors = await Promise.all(Array.from({ length: amount }, () => fakeActorData()));
  actorsCollection.insertMany(
    fakeActors.map((actor) => ({
      ...actor,
      movies: actor.movies?.map((movie) => ({ ...movie, _id: new ObjectId(movie._id) })),
    })),
  );
};
