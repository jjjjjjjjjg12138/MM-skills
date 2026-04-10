import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';

// @ts-ignore
import templateHtml from '../templates/mm-template.html';

// Register helpers
Handlebars.registerHelper('eq', function(a, b) {
  return a === b;
});

function renderTemplate(template: string, data: any): string {
  const compiledTemplate = Handlebars.compile(template);
  return compiledTemplate(data);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node generate-mm-html.js <json_file> <output_html_file>');
    process.exit(1);
  }

  const jsonPath = path.resolve(args[0]);
  const outputPath = path.resolve(args[1]);

  try {
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const html = renderTemplate(templateHtml, jsonData);
    
    fs.writeFileSync(outputPath, html);
    console.log(`Successfully generated: ${outputPath}`);
  } catch (error) {
    console.error('Error generating HTML:', error);
    process.exit(1);
  }
}

main();
