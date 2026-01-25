import { ObjectId } from 'mongodb';
import { actorsInput } from '@debflix/schema';
import { actorsCollection } from '../mongo/db';

export const addActor = async (actor: actorsInput) => {
  const movies = actor.movies?.map((movie) => ({ ...movie, _id: new ObjectId(movie._id) }));
  const insertedActor = await actorsCollection.insertOne({ ...actor, movies });
};
export const getActors = async () => await actorsCollection.find<actorsInput>({}).toArray();

export const getNumberOfActors = async () => await actorsCollection.countDocuments();

export const getActorById = async (id: string): Promise<actorsInput | null> =>
  await actorsCollection.findOne<actorsInput>({ _id: new ObjectId(id) });

export const deleteActor = async (id: string) => await actorsCollection.deleteOne({ _id: new ObjectId(id) });
