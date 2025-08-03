
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { companyInfoTable } from '../db/schema';
import { type UpdateCompanyInfoInput } from '../schema';
import { updateCompanyInfo } from '../handlers/update_company_info';
import { eq } from 'drizzle-orm';

describe('updateCompanyInfo', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  let companyId: number;

  beforeEach(async () => {
    // Create a company info record to update
    const result = await db.insert(companyInfoTable)
      .values({
        company_name: 'Original Company',
        tagline: 'Original Tagline',
        description: 'Original Description',
        logo_url: '/images/original-logo.png',
        contact_email: 'original@company.com',
        contact_phone: '+1-555-0100',
        address: 'Original Address'
      })
      .returning()
      .execute();

    companyId = result[0].id;
  });

  it('should update company info with all fields', async () => {
    const updateInput: UpdateCompanyInfoInput = {
      id: companyId,
      company_name: 'Updated Company',
      tagline: 'Updated Tagline',
      description: 'Updated Description',
      logo_url: '/images/updated-logo.png',
      contact_email: 'updated@company.com',
      contact_phone: '+1-555-0200',
      address: 'Updated Address'
    };

    const result = await updateCompanyInfo(updateInput);

    expect(result.id).toEqual(companyId);
    expect(result.company_name).toEqual('Updated Company');
    expect(result.tagline).toEqual('Updated Tagline');
    expect(result.description).toEqual('Updated Description');
    expect(result.logo_url).toEqual('/images/updated-logo.png');
    expect(result.contact_email).toEqual('updated@company.com');
    expect(result.contact_phone).toEqual('+1-555-0200');
    expect(result.address).toEqual('Updated Address');
    expect(result.updated_at).toBeInstanceOf(Date);
  });

  it('should update only specified fields', async () => {
    const updateInput: UpdateCompanyInfoInput = {
      id: companyId,
      company_name: 'Partially Updated Company',
      contact_email: 'partial@company.com'
    };

    const result = await updateCompanyInfo(updateInput);

    expect(result.company_name).toEqual('Partially Updated Company');
    expect(result.contact_email).toEqual('partial@company.com');
    // Other fields should remain unchanged
    expect(result.tagline).toEqual('Original Tagline');
    expect(result.description).toEqual('Original Description');
    expect(result.logo_url).toEqual('/images/original-logo.png');
    expect(result.contact_phone).toEqual('+1-555-0100');
    expect(result.address).toEqual('Original Address');
  });

  it('should handle null values correctly', async () => {
    const updateInput: UpdateCompanyInfoInput = {
      id: companyId,
      logo_url: null,
      contact_phone: null,
      address: null
    };

    const result = await updateCompanyInfo(updateInput);

    expect(result.logo_url).toBeNull();
    expect(result.contact_phone).toBeNull();
    expect(result.address).toBeNull();
    // Non-null fields should remain unchanged
    expect(result.company_name).toEqual('Original Company');
    expect(result.contact_email).toEqual('original@company.com');
  });

  it('should save updated data to database', async () => {
    const updateInput: UpdateCompanyInfoInput = {
      id: companyId,
      company_name: 'Database Test Company',
      tagline: 'Database Test Tagline'
    };

    await updateCompanyInfo(updateInput);

    const companies = await db.select()
      .from(companyInfoTable)
      .where(eq(companyInfoTable.id, companyId))
      .execute();

    expect(companies).toHaveLength(1);
    expect(companies[0].company_name).toEqual('Database Test Company');
    expect(companies[0].tagline).toEqual('Database Test Tagline');
    expect(companies[0].updated_at).toBeInstanceOf(Date);
  });

  it('should update the updated_at timestamp', async () => {
    // Get original timestamp
    const originalCompany = await db.select()
      .from(companyInfoTable)
      .where(eq(companyInfoTable.id, companyId))
      .execute();

    const originalUpdatedAt = originalCompany[0].updated_at;

    // Wait a bit to ensure timestamp difference
    await new Promise(resolve => setTimeout(resolve, 10));

    const updateInput: UpdateCompanyInfoInput = {
      id: companyId,
      company_name: 'Timestamp Test Company'
    };

    const result = await updateCompanyInfo(updateInput);

    expect(result.updated_at).toBeInstanceOf(Date);
    expect(result.updated_at.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
  });

  it('should throw error for non-existent company', async () => {
    const updateInput: UpdateCompanyInfoInput = {
      id: 99999,
      company_name: 'Non-existent Company'
    };

    await expect(updateCompanyInfo(updateInput)).rejects.toThrow(/not found/i);
  });
});
