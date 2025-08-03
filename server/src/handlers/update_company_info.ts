
import { db } from '../db';
import { companyInfoTable } from '../db/schema';
import { type UpdateCompanyInfoInput, type CompanyInfo } from '../schema';
import { eq } from 'drizzle-orm';

export const updateCompanyInfo = async (input: UpdateCompanyInfoInput): Promise<CompanyInfo> => {
  try {
    // Build update object with only provided fields
    const updateData: any = {
      updated_at: new Date()
    };

    if (input.company_name !== undefined) {
      updateData.company_name = input.company_name;
    }
    if (input.tagline !== undefined) {
      updateData.tagline = input.tagline;
    }
    if (input.description !== undefined) {
      updateData.description = input.description;
    }
    if (input.logo_url !== undefined) {
      updateData.logo_url = input.logo_url;
    }
    if (input.contact_email !== undefined) {
      updateData.contact_email = input.contact_email;
    }
    if (input.contact_phone !== undefined) {
      updateData.contact_phone = input.contact_phone;
    }
    if (input.address !== undefined) {
      updateData.address = input.address;
    }

    // Update company info record
    const result = await db.update(companyInfoTable)
      .set(updateData)
      .where(eq(companyInfoTable.id, input.id))
      .returning()
      .execute();

    if (result.length === 0) {
      throw new Error(`Company info with id ${input.id} not found`);
    }

    return result[0];
  } catch (error) {
    console.error('Company info update failed:', error);
    throw error;
  }
};
