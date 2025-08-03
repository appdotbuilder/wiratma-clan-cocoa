
import { db } from '../db';
import { featuresTable } from '../db/schema';
import { type Feature } from '../schema';
import { eq, asc } from 'drizzle-orm';

export const getFeatures = async (): Promise<Feature[]> => {
  try {
    const results = await db.select()
      .from(featuresTable)
      .where(eq(featuresTable.is_active, true))
      .orderBy(asc(featuresTable.sort_order))
      .execute();

    return results;
  } catch (error) {
    console.error('Failed to fetch features:', error);
    throw error;
  }
};
