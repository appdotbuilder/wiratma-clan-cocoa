
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { createContactSubmissionInputSchema, updateHeroSectionInputSchema, updateCompanyInfoInputSchema } from './schema';
import { getHeroSection } from './handlers/get_hero_section';
import { getCompanyInfo } from './handlers/get_company_info';
import { getProductCategories } from './handlers/get_product_categories';
import { getFeatures } from './handlers/get_features';
import { createContactSubmission } from './handlers/create_contact_submission';
import { updateHeroSection } from './handlers/update_hero_section';
import { updateCompanyInfo } from './handlers/update_company_info';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),
  
  // Landing page content endpoints
  getHeroSection: publicProcedure
    .query(() => getHeroSection()),
  
  getCompanyInfo: publicProcedure
    .query(() => getCompanyInfo()),
  
  getProductCategories: publicProcedure
    .query(() => getProductCategories()),
  
  getFeatures: publicProcedure
    .query(() => getFeatures()),
  
  // Contact form submission
  createContactSubmission: publicProcedure
    .input(createContactSubmissionInputSchema)
    .mutation(({ input }) => createContactSubmission(input)),
  
  // Admin endpoints for content management
  updateHeroSection: publicProcedure
    .input(updateHeroSectionInputSchema)
    .mutation(({ input }) => updateHeroSection(input)),
  
  updateCompanyInfo: publicProcedure
    .input(updateCompanyInfoInputSchema)
    .mutation(({ input }) => updateCompanyInfo(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
