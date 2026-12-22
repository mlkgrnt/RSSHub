import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['./lib/server.ts'],
    // Wait for https://github.com/vercel/vercel/pull/14429
    // Then we can set outDir to outputDirectory in vercel.json
    outDir: 'src',
    minify: true,
    shims: true,
    clean: true,
    // copy: [{ from: 'lib/assets', to: 'dist' }],
    deps: {
        onlyBundle: false,
        // Vercel's runtime disables `require(esm)`, and `sanitize-html` (CommonJS) requires the
        // ESM-only `htmlparser2`. Bundle them, along with htmlparser2's own dependencies (so its
        // older `entities` is used instead of the root one), into the ESM output.
        alwaysBundle: (id, importer) => id === 'sanitize-html' || id === 'htmlparser2' || (Boolean(importer) && /[/\\]htmlparser2[/\\]/.test(importer)),
    },
});
