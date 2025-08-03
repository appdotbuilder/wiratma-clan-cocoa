
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { featuresTable } from '../db/schema';
import { getFeatures } from '../handlers/get_features';

describe('getFeatures', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return empty array when no features exist', async () => {
    const result = await getFeatures();
    expect(result).toEqual([]);
  });

  it('should return only active features', async () => {
    // Create test features - one active, one inactive
    await db.insert(featuresTable).values([
      {
        title: 'Active Feature',
        description: 'This feature is active',
        icon_name: 'icon-active',
        image_url: null,
        sort_order: 1,
        is_active: true
      },
      {
        title: 'Inactive Feature',
        description: 'This feature is inactive',
        icon_name: 'icon-inactive',
        image_url: null,
        sort_order: 2,
        is_active: false
      }
    ]).execute();

    const result = await getFeatures();

    expect(result).toHaveLength(1);
    expect(result[0].title).toEqual('Active Feature');
    expect(result[0].is_active).toBe(true);
  });

  it('should return features ordered by sort_order', async () => {
    // Create features with different sort orders
    await db.insert(featuresTable).values([
      {
        title: 'Third Feature',
        description: 'Should appear third',
        icon_name: 'icon-3',
        image_url: null,
        sort_order: 3,
        is_active: true
      },
      {
        title: 'First Feature',
        description: 'Should appear first',
        icon_name: 'icon-1',
        image_url: null,
        sort_order: 1,
        is_active: true
      },
      {
        title: 'Second Feature',
        description: 'Should appear second',
        icon_name: 'icon-2',
        image_url: null,
        sort_order: 2,
        is_active: true
      }
    ]).execute();

    const result = await getFeatures();

    expect(result).toHaveLength(3);
    expect(result[0].title).toEqual('First Feature');
    expect(result[0].sort_order).toEqual(1);
    expect(result[1].title).toEqual('Second Feature');
    expect(result[1].sort_order).toEqual(2);
    expect(result[2].title).toEqual('Third Feature');
    expect(result[2].sort_order).toEqual(3);
  });

  it('should return features with all expected fields', async () => {
    await db.insert(featuresTable).values({
      title: 'Complete Feature',
      description: 'Feature with all fields populated',
      icon_name: 'complete-icon',
      image_url: 'https://example.com/image.jpg',
      sort_order: 1,
      is_active: true
    }).execute();

    const result = await getFeatures();

    expect(result).toHaveLength(1);
    const feature = result[0];
    expect(feature.id).toBeDefined();
    expect(feature.title).toEqual('Complete Feature');
    expect(feature.description).toEqual('Feature with all fields populated');
    expect(feature.icon_name).toEqual('complete-icon');
    expect(feature.image_url).toEqual('https://example.com/image.jpg');
    expect(feature.sort_order).toEqual(1);
    expect(feature.is_active).toBe(true);
    expect(feature.created_at).toBeInstanceOf(Date);
    expect(feature.updated_at).toBeInstanceOf(Date);
  });
});
