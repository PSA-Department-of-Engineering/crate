import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: process.env.SITE_URL || undefined,
    base: process.env.DOCS_BASE || '/',
    integrations: [
        starlight({
            title: "Crate",
        }),
    ],
});
