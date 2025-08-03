
import { db } from '../db';
import { companyInfoTable } from '../db/schema';
import { type CompanyInfo } from '../schema';

export const getCompanyInfo = async (): Promise<CompanyInfo | null> => {
  try {
    const result = await db.select()
      .from(companyInfoTable)
      .limit(1)
      .execute();

    if (result.length === 0) {
      return null;
    }

    return result[0];
  } catch (error) {
    console.error('Company info retrieval failed:', error);
    throw error;
  }
};
