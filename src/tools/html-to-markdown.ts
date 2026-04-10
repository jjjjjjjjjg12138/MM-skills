import * as fs from 'fs';
import * as path from 'path';
import TurndownService from 'turndown';

// Turndown configuration for clean markdown
const turndownService = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  codeBlockStyle: 'fenced'
});

// Custom rules for Bosch-styled template
turndownService.addRule('remove-header-backdrop', {
  filter: (node: HTMLElement) => node.classList.contains('absolute') && node.classList.contains('blur-3xl'),
  replacement: () => ''
});

turndownService.addRule('cleanup-icons', {
  filter: (node: HTMLElement) => node.tagName === 'I' && node.hasAttribute('data-lucide'),
  replacement: () => ''
});

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node html-to-markdown.ts <html_file> <output_md_file>');
    process.exit(1);
  }

  const htmlPath = path.resolve(args[0]);
  const outputPath = path.resolve(args[1]);

  try {
    const html = fs.readFileSync(htmlPath, 'utf8');
    
    // Simple extraction of the main content area to avoid boilerplate
    const contentMatch = html.match(/<div id="minutes-content"[\s\S]*?<\/div>[\s\S]*?<\/footer>/);
    const htmlToConvert = contentMatch ? contentMatch[0] : html;
    
    let markdown = turndownService.turndown(htmlToConvert);

    // Post-processing cleanup for specific template artifacts
    markdown = markdown
      .replace(/\n{3,}/g, '\n\n') // Remove excessive newlines
      .replace(/\[\s*External Link\s*\]\(mailto:.*?\)/g, '') // Remove mailto links if they look weird
      .trim();

    fs.writeFileSync(outputPath, markdown);
    console.log(`Successfully converted: ${outputPath}`);
  } catch (error) {
    console.error('Error converting HTML to Markdown:', error);
    process.exit(1);
  }
}

main();
