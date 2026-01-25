import { Movie } from '@debflix/schema';
import { ObjectId, PullOperator } from 'mongodb';

import { moviesCollection, usersCollection } from '../mongo/db';
import { checkIfLiked } from './usersService';

export const addMovie = (movie: Omit<Movie, '_id'>) => {
  moviesCollection.insertOne(movie);
};

export const getMovies = async (): Promise<Movie[]> => await moviesCollection.find<Movie>({}).toArray();

export const getMovieById = async (id: string): Promise<Movie | null> =>
  await moviesCollection.findOne<Movie | null>({ _id: new ObjectId(id) });

export const deleteMovie = async (id: string) => await moviesCollection.deleteOne({ _id: new ObjectId(id) });

export const getMoviesByCategory = async (category: string): Promise<Movie[]> =>
  await moviesCollection.find<Movie>({ categories: { $in: [category.toLowerCase()] } }).toArray();

export const getTopMovie = async (): Promise<Movie | null> => {
  const topMovie = await moviesCollection.aggregate<Movie>([{ $sort: { likes: -1 } }, { $limit: 1 }]).toArray();

  return topMovie.length > 0 ? topMovie[0] : null;
};

export const getSearchedMovie = async (title: string): Promise<Movie[]> => {
  const searchedMovie = await moviesCollection
    .find<Movie>({
      title: { $regex: title },
    })
    .toArray();
  return searchedMovie;
};

export const checkIfMovieExist = (title: string) => moviesCollection.findOne<Movie>({ title: title });

export const getNumOfMovies = async (category: string) =>
  await moviesCollection.countDocuments({ categories: { $in: [category.toLowerCase()] } });

export const updateMovieLikes = async (movieId: string, userId: string) => {
  const movie = getMovieById(movieId);
  if (!movie) return;

  const isLiked = await checkIfLiked(movieId, userId);

  if (isLiked) {
    await moviesCollection.updateOne({ _id: new ObjectId(movieId) }, { $inc: { likes: -1 } });
    const likedMovies: PullOperator<Document> = { likedMovies: new ObjectId(movieId) };
    await usersCollection.updateOne({ _id: new ObjectId(userId) }, { $pull: likedMovies });
    return;
  }
  await moviesCollection.updateOne({ _id: new ObjectId(movieId) }, { $inc: { likes: 1 } });
  await usersCollection.updateOne({ _id: new ObjectId(userId) }, { $addToSet: { likedMovies: new ObjectId(movieId) } });
};
