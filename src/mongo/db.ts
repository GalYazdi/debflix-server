import { config } from 'dotenv';
import { MongoClient } from 'mongodb';

config();
const client: MongoClient = new MongoClient(process.env.MONGO_URI!);

export const connectToDB = async () => {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    console.log(`connected to database ${process.env.MONGO_DB_NAME}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const db = client.db(process.env.MONGO_DB_NAME);

export const categoriesCollection = db.collection('categories');
export const moviesCollection = db.collection('movies');
export const actorsCollection = db.collection('actors');
export const usersCollection = db.collection('users');
