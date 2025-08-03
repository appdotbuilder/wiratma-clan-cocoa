
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { heroSectionsTable } from '../db/schema';
import { getHeroSection } from '../handlers/get_hero_section';

describe('getHeroSection', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return null when no hero sections exist', async () => {
    const result = await getHeroSection();
    expect(result).toBe(null);
  });

  it('should return null when no active hero sections exist', async () => {
    // Create inactive hero section
    await db.insert(heroSectionsTable)
      .values({
        headline: 'Test Headline',
        subheadline: 'Test Subheadline',
        cta_text: 'Test CTA',
        cta_link: '/test',
        background_image_url: '/test-bg.jpg',
        is_active: false
      })
      .execute();

    const result = await getHeroSection();
    expect(result).toBe(null);
  });

  it('should return active hero section', async () => {
    // Create active hero section
    const insertResult = await db.insert(heroSectionsTable)
      .values({
        headline: 'Active Headline',
        subheadline: 'Active Subheadline',
        cta_text: 'Active CTA',
        cta_link: '/active',
        background_image_url: '/active-bg.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const result = await getHeroSection();

    expect(result).toBeDefined();
    expect(result!.id).toBe(insertResult[0].id);
    expect(result!.headline).toBe('Active Headline');
    expect(result!.subheadline).toBe('Active Subheadline');
    expect(result!.cta_text).toBe('Active CTA');
    expect(result!.cta_link).toBe('/active');
    expect(result!.background_image_url).toBe('/active-bg.jpg');
    expect(result!.is_active).toBe(true);
    expect(result!.created_at).toBeInstanceOf(Date);
    expect(result!.updated_at).toBeInstanceOf(Date);
  });

  it('should return first active hero section when multiple active sections exist', async () => {
    // Create first active hero section
    const firstResult = await db.insert(heroSectionsTable)
      .values({
        headline: 'First Active',
        subheadline: 'First Subheadline',
        cta_text: 'First CTA',
        cta_link: '/first',
        background_image_url: '/first-bg.jpg',
        is_active: true
      })
      .returning()
      .execute();

    // Create second active hero section
    await db.insert(heroSectionsTable)
      .values({
        headline: 'Second Active',
        subheadline: 'Second Subheadline',
        cta_text: 'Second CTA',
        cta_link: '/second',
        background_image_url: '/second-bg.jpg',
        is_active: true
      })
      .execute();

    const result = await getHeroSection();

    expect(result).toBeDefined();
    expect(result!.id).toBe(firstResult[0].id);
    expect(result!.headline).toBe('First Active');
  });

  it('should ignore inactive sections when active ones exist', async () => {
    // Create inactive hero section first
    await db.insert(heroSectionsTable)
      .values({
        headline: 'Inactive Headline',
        subheadline: 'Inactive Subheadline',
        cta_text: 'Inactive CTA',
        cta_link: '/inactive',
        background_image_url: '/inactive-bg.jpg',
        is_active: false
      })
      .execute();

    // Create active hero section
    const activeResult = await db.insert(heroSectionsTable)
      .values({
        headline: 'Active Headline',
        subheadline: 'Active Subheadline',
        cta_text: 'Active CTA',
        cta_link: '/active',
        background_image_url: '/active-bg.jpg',
        is_active: true
      })
      .returning()
      .execute();

    const result = await getHeroSection();

    expect(result).toBeDefined();
    expect(result!.id).toBe(activeResult[0].id);
    expect(result!.headline).toBe('Active Headline');
    expect(result!.is_active).toBe(true);
  });
});
