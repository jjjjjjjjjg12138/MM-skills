import express from 'express';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
// @ts-ignore
import editorTemplate from '../templates/mm-editor.html';

const app = express();
app.use(express.json());

const PORT = 3500;

// Get the initial JSON from the command line argument
const JSON_FILE_PATH = process.argv[2] ? path.resolve(process.argv[2]) : null;

if (!JSON_FILE_PATH || !fs.existsSync(JSON_FILE_PATH)) {
  console.error(`\n[Error] Please provide a valid JSON file path.`);
  console.error(`Usage: node mm-editor-server.js <json-file-path>`);
  process.exit(1);
}

// Serve the editor with inlined JSON
app.get('/', (req, res) => {
  try {
    const initialJsonString = fs.readFileSync(JSON_FILE_PATH!, 'utf-8');
    const html = editorTemplate.replace('{{initial_json}}', initialJsonString);
    res.send(html);
  } catch (err) {
    console.error("[Server] Error reading initial JSON:", err);
    res.status(500).send("Error reading initial JSON");
  }
});

// Handle the publish request
app.post('/publish', (req, res) => {
  const updatedJson = req.body;
  
  try {
    // Overwrite the original JSON file with updated data
    fs.writeFileSync(JSON_FILE_PATH!, JSON.stringify(updatedJson, null, 2));
    console.log(`\n[Server] Received updated JSON. Saved to ${JSON_FILE_PATH}`);
    
    // Automatic Generation Step
    const timestamp = new Date().toISOString().split('T')[0];
    const safeTitle = (updatedJson.title || 'untitled').replace(/[^a-z0-9]/gi, '_').substring(0, 30);
    const finalHtmlPath = path.resolve(`playground/MM_${timestamp}_${safeTitle}.html`);
    
    // The bundled generator will be in the same directory as this script in the product/mm-skill/dist/
    const generatorScript = path.join(__dirname, 'mm-generator.js');

    console.log(`[Server] Automatically generating final HTML: ${finalHtmlPath}`);
    
    // Use node to run the bundled generator
    const command = `node "${generatorScript}" "${JSON_FILE_PATH}" "${finalHtmlPath}"`;
    console.log(`[Server] Running command: ${command}`);

    exec(command, (err, stdout, stderr) => {
      console.log(`[Server] Generator finished. stdout: ${stdout || '(empty)'}`);
      if (stderr) console.error(`[Server] Generator stderr: ${stderr}`);
      
      if (err) {
        console.error("[Server] Auto-generation failed with error:", err);
        return res.status(500).send("Generation failed: " + err.message);
      }
      
      console.log(`[Server] Success! Final HTML is at: ${finalHtmlPath}`);
      res.sendStatus(200);

      // Clean up and shut down
      setTimeout(() => {
        console.log("[Server] Workflow complete. Shutting down...");
        process.exit(0);
      }, 1000);
    });
  } catch (err) {
    console.error("[Server] Error saving JSON:", err);
    res.sendStatus(500);
  }
});

const server = app.listen(PORT, () => {
  console.log(`\n[MM-Skill Editor] Running at http://localhost:${PORT}`);
  console.log(`[MM-Skill Editor] Please refine your minutes in the browser and click "Confirm & Publish".`);
  
  // Try to open the browser automatically
  const start = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
  exec(`${start} http://localhost:${PORT}`);
}).on('error', (err: any) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n[Error] Port ${PORT} is already in use. Editor server cannot start.`);
  } else {
    console.error(`\n[Error] Failed to start server: ${err.message}`);
  }
  process.exit(1); // Exit with error for agent detection
});
