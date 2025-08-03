
import { serial, text, pgTable, timestamp, boolean, integer, pgEnum } from 'drizzle-orm/pg-core';

// Define enums
export const contactStatusEnum = pgEnum('contact_status', ['new', 'contacted', 'closed']);

// Hero section table
export const heroSectionsTable = pgTable('hero_sections', {
  id: serial('id').primaryKey(),
  headline: text('headline').notNull(),
  subheadline: text('subheadline').notNull(),
  cta_text: text('cta_text').notNull(),
  cta_link: text('cta_link').notNull(),
  background_image_url: text('background_image_url'),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Company info table
export const companyInfoTable = pgTable('company_info', {
  id: serial('id').primaryKey(),
  company_name: text('company_name').notNull(),
  tagline: text('tagline').notNull(),
  description: text('description').notNull(),
  logo_url: text('logo_url'),
  contact_email: text('contact_email').notNull(),
  contact_phone: text('contact_phone'),
  address: text('address'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Product categories table
export const productCategoriesTable = pgTable('product_categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  image_url: text('image_url'),
  sort_order: integer('sort_order').notNull().default(0),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Features/value propositions table
export const featuresTable = pgTable('features', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  icon_name: text('icon_name'),
  image_url: text('image_url'),
  sort_order: integer('sort_order').notNull().default(0),
  is_active: boolean('is_active').notNull().default(true),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Contact form submissions table
export const contactSubmissionsTable = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  company: text('company'),
  phone: text('phone'),
  message: text('message').notNull(),
  status: contactStatusEnum('status').notNull().default('new'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// TypeScript types for the table schemas
export type HeroSection = typeof heroSectionsTable.$inferSelect;
export type NewHeroSection = typeof heroSectionsTable.$inferInsert;
export type CompanyInfo = typeof companyInfoTable.$inferSelect;
export type NewCompanyInfo = typeof companyInfoTable.$inferInsert;
export type ProductCategory = typeof productCategoriesTable.$inferSelect;
export type NewProductCategory = typeof productCategoriesTable.$inferInsert;
export type Feature = typeof featuresTable.$inferSelect;
export type NewFeature = typeof featuresTable.$inferInsert;
export type ContactSubmission = typeof contactSubmissionsTable.$inferSelect;
export type NewContactSubmission = typeof contactSubmissionsTable.$inferInsert;

// Export all tables for proper query building
export const tables = {
  heroSections: heroSectionsTable,
  companyInfo: companyInfoTable,
  productCategories: productCategoriesTable,
  features: featuresTable,
  contactSubmissions: contactSubmissionsTable,
};
