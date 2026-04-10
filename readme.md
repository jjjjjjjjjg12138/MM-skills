# AI-Powered Meeting Minutes Generator (MM-Skill)

A professional meeting minutes generation tool for AI agents (Gemini CLI, Claude Code, GitHub Copilot), designed to transform transcripts into corporate-styled deliverables.

## Features
- **Agent-Agnostic**: Compatible with any advanced LLM-powered CLI agent.
- **VTT/TXT Parsing**: Automatically cleans transcripts by removing timestamps and speaker metadata.
- **Bosch-Styled Output**: Generates beautiful, standalone HTML files with corporate-inspired aesthetics.
- **Zero-Return Workflow**: Includes an interactive Vue.js-based editor for real-time refinement in the browser.
- **Robust Rendering**: Powered by Handlebars for clean, reliable template processing.
- **Multi-Format Support**: Automatically generates professional Markdown versions alongside HTML.
- **Smart Logic**: Predicts corporate emails and categorizes project milestones automatically.

## Quick Start
1. **Analyze Transcript**:
   ```bash
   # Use the skill within your AI agent
   Analyze playground/meeting.vtt and generate minutes
   ```
2. **Interactive Refinement**:
   - The CLI will start a local server (`http://localhost:3500`).
   - Open the link, refine the AI-generated JSON.
   - Click **"Confirm & Publish"** to generate the final HTML.

## Tech Stack
- **Engine**: Node.js / TypeScript
- **Template**: Handlebars
- **Frontend**: Vue.js 3 (CDN) & Tailwind CSS (CDN)
- **Icons**: Lucide
- **Server**: Express

## Project Structure
- `product/mm-skill/SKILL.md`: Core skill definition.
- `src/lib/vtt-parser.ts`: Transcript processing logic.
- `src/templates/`: HTML templates for the final output and the editor.
- `src/tools/editor-server.ts`: The interactive publish server.
- `src/tools/generate-mm-html.ts`: The Handlebars-based HTML generator.
