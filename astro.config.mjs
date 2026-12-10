// @ts-check
import { defineConfig } from 'astro/config';

// Production origin, used for canonical and social links. Override with SITE_URL
// if the site lives somewhere else.
const site = process.env.SITE_URL || 'https://roadvale.lambdainteractive.xyz';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'always',
});
