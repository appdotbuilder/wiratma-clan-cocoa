
import { db } from '../db';
import { contactSubmissionsTable } from '../db/schema';
import { type CreateContactSubmissionInput, type ContactSubmission } from '../schema';

export const createContactSubmission = async (input: CreateContactSubmissionInput): Promise<ContactSubmission> => {
  try {
    // Insert contact submission record
    const result = await db.insert(contactSubmissionsTable)
      .values({
        name: input.name,
        email: input.email,
        company: input.company,
        phone: input.phone,
        message: input.message
        // status defaults to 'new' per schema definition
      })
      .returning()
      .execute();

    return result[0];
  } catch (error) {
    console.error('Contact submission creation failed:', error);
    throw error;
  }
};
