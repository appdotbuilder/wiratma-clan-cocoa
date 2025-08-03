
import { z } from 'zod';

// Hero section schema
export const heroSectionSchema = z.object({
  id: z.number(),
  headline: z.string(),
  subheadline: z.string(),
  cta_text: z.string(),
  cta_link: z.string(),
  background_image_url: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type HeroSection = z.infer<typeof heroSectionSchema>;

// Company info schema
export const companyInfoSchema = z.object({
  id: z.number(),
  company_name: z.string(),
  tagline: z.string(),
  description: z.string(),
  logo_url: z.string().nullable(),
  contact_email: z.string(),
  contact_phone: z.string().nullable(),
  address: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type CompanyInfo = z.infer<typeof companyInfoSchema>;

// Product category schema
export const productCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  image_url: z.string().nullable(),
  sort_order: z.number().int(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ProductCategory = z.infer<typeof productCategorySchema>;

// Feature/value proposition schema
export const featureSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  icon_name: z.string().nullable(),
  image_url: z.string().nullable(),
  sort_order: z.number().int(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Feature = z.infer<typeof featureSchema>;

// Contact form submission schema
export const contactSubmissionSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  company: z.string().nullable(),
  phone: z.string().nullable(),
  message: z.string(),
  status: z.enum(['new', 'contacted', 'closed']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

// Input schemas for creating/updating data
export const createContactSubmissionInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  company: z.string().nullable(),
  phone: z.string().nullable(),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

export type CreateContactSubmissionInput = z.infer<typeof createContactSubmissionInputSchema>;

export const updateHeroSectionInputSchema = z.object({
  id: z.number(),
  headline: z.string().optional(),
  subheadline: z.string().optional(),
  cta_text: z.string().optional(),
  cta_link: z.string().optional(),
  background_image_url: z.string().nullable().optional(),
  is_active: z.boolean().optional()
});

export type UpdateHeroSectionInput = z.infer<typeof updateHeroSectionInputSchema>;

export const updateCompanyInfoInputSchema = z.object({
  id: z.number(),
  company_name: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  logo_url: z.string().nullable().optional(),
  contact_email: z.string().email().optional(),
  contact_phone: z.string().nullable().optional(),
  address: z.string().nullable().optional()
});

export type UpdateCompanyInfoInput = z.infer<typeof updateCompanyInfoInputSchema>;
