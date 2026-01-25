import { faker } from '@faker-js/faker';
import { categoriesInput } from '@debflix/schema';

import { getRandomCategory } from './fakeHelpers';
import { categoriesCollection } from '../../mongo/db';

const fakeCategoryData = (): categoriesInput => ({
  name: getRandomCategory(),
  description: faker.lorem.sentence(),
});

export const generateFakeCategories = (amount: number) => {
  const fakeCategories = Array.from({ length: amount }, () => fakeCategoryData());
  categoriesCollection.insertMany(fakeCategories);
};
