
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { companyInfoTable } from '../db/schema';
import { getCompanyInfo } from '../handlers/get_company_info';

describe('getCompanyInfo', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should return null when no company info exists', async () => {
    const result = await getCompanyInfo();
    expect(result).toBeNull();
  });

  it('should return company info when it exists', async () => {
    // Create test company info
    const testCompanyInfo = {
      company_name: 'PT Wiratma Clan Cocoa.Tbk',
      tagline: 'Fondasi Rasa Cokelat Terbaik',
      description: 'Perusahaan pengolahan cokelat terkemuka',
      logo_url: '/images/company-logo.png',
      contact_email: 'info@wiratmacocoa.com',
      contact_phone: '+62-21-1234-5678',
      address: 'Jakarta, Indonesia'
    };

    await db.insert(companyInfoTable)
      .values(testCompanyInfo)
      .execute();

    const result = await getCompanyInfo();

    expect(result).not.toBeNull();
    expect(result!.company_name).toEqual('PT Wiratma Clan Cocoa.Tbk');
    expect(result!.tagline).toEqual('Fondasi Rasa Cokelat Terbaik');
    expect(result!.description).toEqual('Perusahaan pengolahan cokelat terkemuka');
    expect(result!.logo_url).toEqual('/images/company-logo.png');
    expect(result!.contact_email).toEqual('info@wiratmacocoa.com');
    expect(result!.contact_phone).toEqual('+62-21-1234-5678');
    expect(result!.address).toEqual('Jakarta, Indonesia');
    expect(result!.id).toBeDefined();
    expect(result!.created_at).toBeInstanceOf(Date);
    expect(result!.updated_at).toBeInstanceOf(Date);
  });

  it('should return only the first record when multiple exist', async () => {
    // Create multiple company info records
    const firstCompany = {
      company_name: 'First Company',
      tagline: 'First Tagline',
      description: 'First Description',
      contact_email: 'first@company.com'
    };

    const secondCompany = {
      company_name: 'Second Company',
      tagline: 'Second Tagline',
      description: 'Second Description',
      contact_email: 'second@company.com'
    };

    await db.insert(companyInfoTable)
      .values([firstCompany, secondCompany])
      .execute();

    const result = await getCompanyInfo();

    expect(result).not.toBeNull();
    expect(result!.company_name).toEqual('First Company');
    expect(result!.contact_email).toEqual('first@company.com');
  });
});
