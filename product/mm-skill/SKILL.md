# AI-Powered Meeting Minutes Generator Skill

Use this skill to transform meeting transcripts (.vtt or .txt) into professional, Bosch-styled meeting minutes (HTML and Markdown).

## Purpose
Automate the extraction of participants, status, and action items from transcripts while adhering to corporate documentation standards. This skill is designed to work with any AI agent (e.g., Gemini CLI, Claude Code, GitHub Copilot).

## Workflow

1. **Analysis**:
   - The agent reads the provided transcript file.
   - The agent uses an advanced LLM (e.g., Gemini 1.5 Pro, Claude 3.5 Sonnet) to generate a structured JSON summary.
   - **Business Rules**:
     - Predict emails: `FirstName.LastName@cn.bosch.com`.
     - Categorize Project Status: `Initiation`, `Planning & Execution`, `Launch`, `Closing`.
     - Handle "Other" categories with manual input support.

2. **Interactive Refinement & Direct Publishing (Zero-Return)**:
   - The agent MUST offer: "Would you like to refine these details in your browser with one-click publishing?"
   - **Direct Publish Workflow**:
     - The agent saves the AI-generated JSON to `playground/initial_summary.json`.
     - The agent runs `node dist/mm-editor-server.js playground/initial_summary.json` in the background.
     - The user edits in the browser and clicks **"Confirm & Publish"**.
     - The server automatically saves the updated JSON back to `playground/initial_summary.json` and shuts down.
     - The agent detects the file and proceeds to final HTML and Markdown generation.

3. **Generation**:
   - Once confirmed, the agent uses:
     - `node dist/mm-generator.js playground/initial_summary.json product/MM_Final.html` to generate the final Bosch-styled HTML.
     - `node dist/mm-to-markdown.js product/MM_Final.html product/MM_Final.md` to generate a clean Markdown version.
   - The final files are saved to the `product/` directory.

## Tool Usage Requirements

- **Environment**: Only `node` (v18+) is required. No `npm install` or `tsx` needed for execution.
- **VTT Parsing**: Use `src/lib/vtt-parser.ts` logic to clean transcripts before sending to AI.
- **HTML Generation**: Run `node dist/mm-generator.js <json-file> <output-html>`.
- **Markdown Conversion**: Run `node dist/mm-to-markdown.js <input-html> <output-md>`.
- **Refinement Server**: Run `node dist/mm-editor-server.js <json-file>`.


## Prompt Engineering for JSON Generation

The agent should use the following schema for the AI call:

```json
{
  "title": "string",
  "date": "YYYY-MM-DD",
  "meetingType": "kick-off | regular review | exchange | string",
  "topicPurpose": "one sentence summary",
  "slidesLink": "string (optional)",
  "projectStatus": {
    "category": "Initiation | Planning & Execution | Launch | Closing | Other",
    "milestones": [
      { "label": "string", "status": "completed | current | pending" }
    ]
  },
  "participants": {
    "host": [{ "name": "string", "dept": "string", "email": "string" }],
    "attendance": [{ "name": "string", "dept": "string", "email": "string" }]
  },
  "alignments": ["string"],
  "nextSteps": [
    { "action": "string", "owner": "string", "date": "YYYY-MM-DD" }
  ],
  "remarks": "string (optional)"
}
```

## Corporate Aesthetic
- Follow Bosch-inspired blue (`#0056b3`) styling for HTML.
- Ensure the final HTML is standalone and uses Tailwind CDN.
- Use **Handlebars** for robust rendering and **Turndown** for clean Markdown conversion.
