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

2. **Interactive Refinement Workflow (Fail-safe)**:
   - The agent MUST automatically attempt to start the refinement server:
     - Command: `node dist/mm-editor-server.js playground/initial_summary.json`
   - **Success Case**: If the server starts, the agent says: "I've opened the web editor. Please refine the summary in your browser and click 'Confirm & Publish'."
   - **Failure Case (Fallback)**: If the server fails to start (e.g., port occupied, missing Node.js), the agent MUST:
     - Report: "Web editor failed to start. Let's refine here in the chat instead."
     - Display a structured text preview:
       ```text
       --- Meeting Summary Preview ---
       Participants: [List name (dept)]
       Project Status: [Category] - [Current Milestone]
       Next Steps: [Action Item (Owner)]
       -------------------------------
       ```
     - Action: Ask the user for any specific changes.

## Output Path Logic (Smart Pathing)
- **Rule**: If the user does not specify a destination, the agent MUST save the final .html and .md files in the same directory as the source transcript.
- **Example**:
  - Input: `C:/Meetings/Project_A.vtt`
  - Default Output: `C:/Meetings/Project_A.html` and `C:/Meetings/Project_A.md`.
- **Override**: If the user provides a specific path (e.g., "Save to Desktop"), use that instead.

## Generation Workflow
1. **Source Detection**: Identify the directory of the input transcript (e.g., `TRANSCRIPT_DIR`).
2. **Path Resolution**: 
   - If no output path is specified, set `OUTPUT_HTML = TRANSCRIPT_DIR/<filename>.html` and `OUTPUT_MD = TRANSCRIPT_DIR/<filename>.md`.
   - If an output path is specified (e.g., `DIR/`), set `OUTPUT_HTML = DIR/<filename>.html` and `OUTPUT_MD = DIR/<filename>.md`.
3. **Execution**:
   - Run `node dist/mm-generator.js playground/initial_summary.json <OUTPUT_HTML>`.
   - Run `node dist/mm-to-markdown.js <OUTPUT_HTML> <OUTPUT_MD>`.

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
