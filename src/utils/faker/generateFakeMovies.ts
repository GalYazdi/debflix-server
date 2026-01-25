import { faker } from '@faker-js/faker';
import { Movie } from '@debflix/schema';
import { getRandomCategoties } from './fakeHelpers';
import { moviesCollection } from '../../mongo/db';

export const fakeMovieData = (): Omit<Movie, '_id'> => ({
  title: faker.lorem.words(1),
  year: faker.date.past().getFullYear(),
  director: faker.person.fullName(),
  rating: faker.number.float({ min: 0, max: 10, multipleOf: 0.1 }),
  likes: faker.number.int({ min: 0, max: 1000 }),
  categories: getRandomCategoties(),
});

export const generateFakeMovies = (amount: number) => {
  const fakeMovies = Array.from({ length: amount }, () => fakeMovieData());
  moviesCollection.insertMany(fakeMovies);
};
