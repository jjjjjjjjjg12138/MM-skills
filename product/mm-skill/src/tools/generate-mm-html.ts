import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';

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
  // Use fileURLToPath or a simpler way to get __dirname if needed, 
  // but in tsx/ts-node, __dirname is usually available.
  const templatePath = path.resolve(process.cwd(), 'src/templates/mm-template.html');

  try {
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const template = fs.readFileSync(templatePath, 'utf8');
    const html = renderTemplate(template, jsonData);
    
    fs.writeFileSync(outputPath, html);
    console.log(`Successfully generated: ${outputPath}`);
  } catch (error) {
    console.error('Error generating HTML:', error);
    process.exit(1);
  }
}

main();
