import express from 'express';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

const app = express();
app.use(express.json());

const PORT = 3500;
const JSON_TEMP_PATH = path.resolve('playground/latest_refinement.json');
const EDITOR_PATH = path.resolve('playground/MM_Editor_Live.html');

// Serve the editor
app.get('/', (req, res) => {
  res.sendFile(EDITOR_PATH);
});

// Handle the publish request
app.post('/publish', (req, res) => {
  const updatedJson = req.body;
  
  try {
    fs.writeFileSync(JSON_TEMP_PATH, JSON.stringify(updatedJson, null, 2));
    console.log(`\n[Server] Received updated JSON. Saved to ${JSON_TEMP_PATH}`);
    
    // Automatic Generation Step
    const timestamp = new Date().toISOString().split('T')[0];
    const safeTitle = updatedJson.title.replace(/[^a-z0-9]/gi, '_').substring(0, 30);
    const finalHtmlPath = path.resolve(`playground/MM_${timestamp}_${safeTitle}.html`);
    const generatorScript = path.resolve('src/tools/generate-mm-html.ts');

    console.log(`[Server] Automatically generating final HTML: ${finalHtmlPath}`);
    
    const command = `node --import tsx "${generatorScript}" "${JSON_TEMP_PATH}" "${finalHtmlPath}"`;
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
        if (fs.existsSync(JSON_TEMP_PATH)) fs.unlinkSync(JSON_TEMP_PATH);
        if (fs.existsSync(EDITOR_PATH)) fs.unlinkSync(EDITOR_PATH);
        console.log("[Server] Workflow complete. Shutting down...");
        process.exit(0);
      }, 1000);
    });
  } catch (err) {
    console.error("[Server] Error saving JSON:", err);
    res.sendStatus(500);
  }
});

app.listen(PORT, () => {
  console.log(`\n[MM-Skill Editor] Running at http://localhost:${PORT}`);
  console.log(`[MM-Skill Editor] Please refine your minutes in the browser and click "Confirm & Publish".`);
  
  // Try to open the browser automatically
  const start = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
  exec(`${start} http://localhost:${PORT}`);
});
