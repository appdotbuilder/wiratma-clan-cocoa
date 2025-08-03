
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { productCategoriesTable } from '../db/schema';
import { getProductCategories } from '../handlers/get_product_categories';

describe('getProductCategories', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return empty array when no active categories exist', async () => {
    const result = await getProductCategories();
    expect(result).toEqual([]);
  });

  it('should return active categories ordered by sort_order', async () => {
    // Create test categories with different sort orders
    await db.insert(productCategoriesTable).values([
      {
        name: 'Cocoa Butter',
        description: 'Premium cocoa butter',
        sort_order: 3,
        is_active: true
      },
      {
        name: 'Cocoa Liquor',
        description: 'Pure cocoa mass',
        sort_order: 1,
        is_active: true
      },
      {
        name: 'Cocoa Powder',
        description: 'Natural cocoa powder',
        sort_order: 2,
        is_active: true
      }
    ]).execute();

    const result = await getProductCategories();

    expect(result).toHaveLength(3);
    expect(result[0].name).toEqual('Cocoa Liquor');
    expect(result[0].sort_order).toEqual(1);
    expect(result[1].name).toEqual('Cocoa Powder');
    expect(result[1].sort_order).toEqual(2);
    expect(result[2].name).toEqual('Cocoa Butter');
    expect(result[2].sort_order).toEqual(3);
  });

  it('should exclude inactive categories', async () => {
    // Create both active and inactive categories
    await db.insert(productCategoriesTable).values([
      {
        name: 'Active Category',
        description: 'This should appear',
        sort_order: 1,
        is_active: true
      },
      {
        name: 'Inactive Category',
        description: 'This should not appear',
        sort_order: 2,
        is_active: false
      }
    ]).execute();

    const result = await getProductCategories();

    expect(result).toHaveLength(1);
    expect(result[0].name).toEqual('Active Category');
    expect(result[0].is_active).toBe(true);
  });

  it('should return all required fields for each category', async () => {
    await db.insert(productCategoriesTable).values({
      name: 'Test Category',
      description: 'Test description',
      image_url: '/test-image.jpg',
      sort_order: 1,
      is_active: true
    }).execute();

    const result = await getProductCategories();

    expect(result).toHaveLength(1);
    const category = result[0];
    expect(category.id).toBeDefined();
    expect(category.name).toEqual('Test Category');
    expect(category.description).toEqual('Test description');
    expect(category.image_url).toEqual('/test-image.jpg');
    expect(category.sort_order).toEqual(1);
    expect(category.is_active).toBe(true);
    expect(category.created_at).toBeInstanceOf(Date);
    expect(category.updated_at).toBeInstanceOf(Date);
  });
});
