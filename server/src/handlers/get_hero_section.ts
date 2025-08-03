
import { db } from '../db';
import { heroSectionsTable } from '../db/schema';
import { type HeroSection } from '../schema';
import { eq } from 'drizzle-orm';

export const getHeroSection = async (): Promise<HeroSection | null> => {
  try {
    // Query for active hero section
    const results = await db.select()
      .from(heroSectionsTable)
      .where(eq(heroSectionsTable.is_active, true))
      .limit(1)
      .execute();

    if (results.length === 0) {
      return null;
    }

    // Return the first active hero section
    return results[0];
  } catch (error) {
    console.error('Failed to get hero section:', error);
    throw error;
  }
};
