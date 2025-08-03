
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { heroSectionsTable } from '../db/schema';
import { type UpdateHeroSectionInput } from '../schema';
import { updateHeroSection } from '../handlers/update_hero_section';
import { eq } from 'drizzle-orm';

describe('updateHeroSection', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should update hero section with all fields', async () => {
    // Create initial hero section
    const created = await db.insert(heroSectionsTable)
      .values({
        headline: 'Original Headline',
        subheadline: 'Original Subheadline',
        cta_text: 'Original CTA',
        cta_link: '/original',
        background_image_url: '/original.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const heroId = created[0].id;

    const updateInput: UpdateHeroSectionInput = {
      id: heroId,
      headline: 'Updated Headline',
      subheadline: 'Updated Subheadline',
      cta_text: 'Updated CTA',
      cta_link: '/updated',
      background_image_url: '/updated.jpg',
      is_active: false
    };

    const result = await updateHeroSection(updateInput);

    expect(result.id).toEqual(heroId);
    expect(result.headline).toEqual('Updated Headline');
    expect(result.subheadline).toEqual('Updated Subheadline');
    expect(result.cta_text).toEqual('Updated CTA');
    expect(result.cta_link).toEqual('/updated');
    expect(result.background_image_url).toEqual('/updated.jpg');
    expect(result.is_active).toEqual(false);
    expect(result.created_at).toBeInstanceOf(Date);
    expect(result.updated_at).toBeInstanceOf(Date);
    expect(result.updated_at > result.created_at).toBe(true);
  });

  it('should update hero section with partial fields', async () => {
    // Create initial hero section
    const created = await db.insert(heroSectionsTable)
      .values({
        headline: 'Original Headline',
        subheadline: 'Original Subheadline',
        cta_text: 'Original CTA',
        cta_link: '/original',
        background_image_url: '/original.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const heroId = created[0].id;

    const updateInput: UpdateHeroSectionInput = {
      id: heroId,
      headline: 'Partially Updated Headline',
      is_active: false
    };

    const result = await updateHeroSection(updateInput);

    expect(result.id).toEqual(heroId);
    expect(result.headline).toEqual('Partially Updated Headline');
    expect(result.subheadline).toEqual('Original Subheadline');
    expect(result.cta_text).toEqual('Original CTA');
    expect(result.cta_link).toEqual('/original');
    expect(result.background_image_url).toEqual('/original.jpg');
    expect(result.is_active).toEqual(false);
    expect(result.updated_at).toBeInstanceOf(Date);
  });

  it('should handle null background_image_url', async () => {
    // Create initial hero section
    const created = await db.insert(heroSectionsTable)
      .values({
        headline: 'Original Headline',
        subheadline: 'Original Subheadline',
        cta_text: 'Original CTA',
        cta_link: '/original',
        background_image_url: '/original.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const heroId = created[0].id;

    const updateInput: UpdateHeroSectionInput = {
      id: heroId,
      background_image_url: null
    };

    const result = await updateHeroSection(updateInput);

    expect(result.id).toEqual(heroId);
    expect(result.background_image_url).toBeNull();
  });

  it('should save updated hero section to database', async () => {
    // Create initial hero section
    const created = await db.insert(heroSectionsTable)
      .values({
        headline: 'Original Headline',
        subheadline: 'Original Subheadline',
        cta_text: 'Original CTA',
        cta_link: '/original',
        background_image_url: '/original.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const heroId = created[0].id;

    const updateInput: UpdateHeroSectionInput = {
      id: heroId,
      headline: 'Database Test Headline'
    };

    await updateHeroSection(updateInput);

    // Verify changes in database
    const heroSections = await db.select()
      .from(heroSectionsTable)
      .where(eq(heroSectionsTable.id, heroId))
      .execute();

    expect(heroSections).toHaveLength(1);
    expect(heroSections[0].headline).toEqual('Database Test Headline');
    expect(heroSections[0].subheadline).toEqual('Original Subheadline');
    expect(heroSections[0].updated_at).toBeInstanceOf(Date);
  });

  it('should throw error for non-existent hero section', async () => {
    const updateInput: UpdateHeroSectionInput = {
      id: 99999,
      headline: 'This will fail'
    };

    await expect(updateHeroSection(updateInput)).rejects.toThrow(/not found/i);
  });
});
