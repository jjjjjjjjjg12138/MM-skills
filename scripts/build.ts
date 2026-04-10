import * as esbuild from 'esbuild';
import * as path from 'path';

const tools = [
  { entry: 'src/tools/generate-mm-html.ts', out: 'product/mm-skill/dist/mm-generator.js' },
  { entry: 'src/tools/editor-server.ts', out: 'product/mm-skill/dist/mm-editor-server.js' },
  { entry: 'src/tools/html-to-markdown.ts', out: 'product/mm-skill/dist/mm-to-markdown.js' }
];

async function build() {
  for (const tool of tools) {
    console.log(`Building ${tool.out}...`);
    await esbuild.build({
      entryPoints: [tool.entry],
      bundle: true,
      platform: 'node',
      format: 'cjs',
      outfile: tool.out,
      loader: {
        '.html': 'text'
      },
      external: ['fsevents'] // Ignore optional dependencies
    });
  }
}

build().catch(err => {
  console.error(err);
  process.exit(1);
});
