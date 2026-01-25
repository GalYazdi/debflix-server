import { faker } from '@faker-js/faker';
import { Movie } from '@debflix/schema';

import { moviesCollection } from '../../mongo/db';

export const getRandomMovies = async (): Promise<Movie[]> => {
  const numOfMovies = faker.number.int({ min: 4, max: 6 });
  const allMovies = (await moviesCollection.find().toArray()) ?? [];
  const randomMovies = faker.helpers.arrayElements(allMovies, numOfMovies);
  return randomMovies.map((movie) => ({
    _id: movie._id.toString(),
    title: movie.title,
    year: movie.year,
    director: movie.director,
    rating: movie.rating,
    likes: movie.likes,
    categories: movie.categories,
  }));
};

export const getRandomCategory = () => {
  return faker.helpers.arrayElement(['Action', 'Drama', 'Comedy', 'Horror', 'Documentary', 'Animation']);
};

export const getRandomCategoties = () => {
  return faker.helpers.arrayElements(['action', 'drama', 'comedy', 'horror', 'documentary', 'animation'], 3);
};
