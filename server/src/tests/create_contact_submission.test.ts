
import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { resetDB, createDB } from '../helpers';
import { db } from '../db';
import { contactSubmissionsTable } from '../db/schema';
import { type CreateContactSubmissionInput } from '../schema';
import { createContactSubmission } from '../handlers/create_contact_submission';
import { eq } from 'drizzle-orm';

// Complete test input with all required fields
const testInput: CreateContactSubmissionInput = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  company: 'Test Company Inc',
  phone: '+1-555-123-4567',
  message: 'This is a test message for contact form submission with enough characters'
};

// Minimal test input (only required fields)
const minimalInput: CreateContactSubmissionInput = {
  name: 'Jane Smith',
  email: 'jane.smith@example.com',
  company: null,
  phone: null,
  message: 'Minimal test message with required length'
};

describe('createContactSubmission', () => {
  beforeEach(createDB);
  afterEach(resetDB);

  it('should create a contact submission with all fields', async () => {
    const result = await createContactSubmission(testInput);

    // Verify all fields are correctly set
    expect(result.name).toEqual('John Doe');
    expect(result.email).toEqual('john.doe@example.com');
    expect(result.company).toEqual('Test Company Inc');
    expect(result.phone).toEqual('+1-555-123-4567');
    expect(result.message).toEqual(testInput.message);
    expect(result.status).toEqual('new');
    expect(result.id).toBeDefined();
    expect(result.created_at).toBeInstanceOf(Date);
    expect(result.updated_at).toBeInstanceOf(Date);
  });

  it('should create a contact submission with minimal required fields', async () => {
    const result = await createContactSubmission(minimalInput);

    // Verify required fields are set
    expect(result.name).toEqual('Jane Smith');
    expect(result.email).toEqual('jane.smith@example.com');
    expect(result.company).toBeNull();
    expect(result.phone).toBeNull();
    expect(result.message).toEqual(minimalInput.message);
    expect(result.status).toEqual('new');
    expect(result.id).toBeDefined();
    expect(result.created_at).toBeInstanceOf(Date);
    expect(result.updated_at).toBeInstanceOf(Date);
  });

  it('should save contact submission to database', async () => {
    const result = await createContactSubmission(testInput);

    // Query database to verify record was saved
    const submissions = await db.select()
      .from(contactSubmissionsTable)
      .where(eq(contactSubmissionsTable.id, result.id))
      .execute();

    expect(submissions).toHaveLength(1);
    expect(submissions[0].name).toEqual('John Doe');
    expect(submissions[0].email).toEqual('john.doe@example.com');
    expect(submissions[0].company).toEqual('Test Company Inc');
    expect(submissions[0].phone).toEqual('+1-555-123-4567');
    expect(submissions[0].message).toEqual(testInput.message);
    expect(submissions[0].status).toEqual('new');
    expect(submissions[0].created_at).toBeInstanceOf(Date);
    expect(submissions[0].updated_at).toBeInstanceOf(Date);
  });

  it('should set default status to new', async () => {
    const result = await createContactSubmission(testInput);

    // Verify default status is applied
    expect(result.status).toEqual('new');

    // Verify in database as well
    const submissions = await db.select()
      .from(contactSubmissionsTable)
      .where(eq(contactSubmissionsTable.id, result.id))
      .execute();

    expect(submissions[0].status).toEqual('new');
  });
});
