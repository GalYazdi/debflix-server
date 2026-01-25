import { ObjectId } from 'mongodb';
import { categoriesInput } from '@debflix/schema';
import { categoriesCollection } from '../mongo/db';

export const addCategory = (category: categoriesInput) => {
  categoriesCollection.insertOne(category);
};

export const getCategories = async (): Promise<categoriesInput[]> =>
  await categoriesCollection.find<categoriesInput>({}).toArray();

export const getCategoryById = async (id: string): Promise<categoriesInput | null> =>
  await categoriesCollection.findOne<categoriesInput>({ _id: new ObjectId(id) });

export const getCategoriesNames = async () => {
  const categories = await categoriesCollection
    .aggregate([
      {
        $group: {
          _id: '$name',
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ])
    .toArray();
  return categories.map((c) => c._id);
};

export const deleteCategory = async (id: string) => await categoriesCollection.deleteOne({ _id: new ObjectId(id) });
