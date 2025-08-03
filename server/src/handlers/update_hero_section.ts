
import { db } from '../db';
import { heroSectionsTable } from '../db/schema';
import { type UpdateHeroSectionInput, type HeroSection } from '../schema';
import { eq } from 'drizzle-orm';

export const updateHeroSection = async (input: UpdateHeroSectionInput): Promise<HeroSection> => {
  try {
    // Build update object with only provided fields
    const updateData: any = {};
    
    if (input.headline !== undefined) {
      updateData.headline = input.headline;
    }
    if (input.subheadline !== undefined) {
      updateData.subheadline = input.subheadline;
    }
    if (input.cta_text !== undefined) {
      updateData.cta_text = input.cta_text;
    }
    if (input.cta_link !== undefined) {
      updateData.cta_link = input.cta_link;
    }
    if (input.background_image_url !== undefined) {
      updateData.background_image_url = input.background_image_url;
    }
    if (input.is_active !== undefined) {
      updateData.is_active = input.is_active;
    }

    // Always update the timestamp
    updateData.updated_at = new Date();

    // Update the record
    const result = await db.update(heroSectionsTable)
      .set(updateData)
      .where(eq(heroSectionsTable.id, input.id))
      .returning()
      .execute();

    if (result.length === 0) {
      throw new Error(`Hero section with id ${input.id} not found`);
    }

    return result[0];
  } catch (error) {
    console.error('Hero section update failed:', error);
    throw error;
  }
};
