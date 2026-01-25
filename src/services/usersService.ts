import { ObjectId } from 'mongodb';
import { usersCollection } from '../mongo/db';
import { User } from '@debflix/schema';

export const getUser = async (userId: string): Promise<User | null> =>
  await usersCollection.findOne<User>({ _id: new ObjectId(userId) });

export const getUserLikes = async (userId: string) => {
  const userLikes = usersCollection.findOne({ _id: new ObjectId(userId) }, { projection: { likedMovies: 1, _id: 0 } });
  return userLikes;
};

export const checkIfLiked = async (movieId: string, userId: string) =>
  await usersCollection.findOne({
    _id: new ObjectId(userId),
    likedMovies: { $in: [new ObjectId(movieId)] },
  });

export const findUserByPersonalNumber = async (personalNumber: string): Promise<User | null> =>
  await usersCollection.findOne<User>({ personalNumber: personalNumber });

export const updateUser = async (firstName: string, lastName: string, birthDate: Date, userId: string) => {
  return await usersCollection.updateOne(
    { _id: new ObjectId(userId) },
    {
      $set: {
        firstName,
        lastName,
        birthDate,
      },
    },
  );
};
