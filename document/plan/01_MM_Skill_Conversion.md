# Project: Meeting Minutes Generator to MM-Skill Conversion

> **Status:** Completed (2026-04-10)
> **Goal:** Transform the React-based reference project into a Gemini CLI-native "Skill" that allows users to generate professional, Bosch-styled meeting minutes directly through the CLI.

---

## 1. Product Operation Presentation (Vision)

The **MM-Skill** provides a seamless, interactive workflow within the Gemini CLI:

1.  **Direct Execution**: User says: "Analyze `meeting.vtt` and generate minutes."
2.  **Automated Processing**: 
    - The skill parses the VTT/TXT file.
    - AI (`gemini-3-flash-preview`) generates structured JSON following the business rules.
3.  **Mandatory Review (Zero-Return Workflow)**:
    - The agent generates an interactive Vue.js-based editor (`playground/MM_Editor_Live.html`).
    - The user refines details in the browser and clicks **"Confirm & Publish"**.
4.  **Final Deliverable**:
    - The system automatically generates a standalone, Bosch-styled HTML file in the `product/` directory.

---

## 2. Implementation Details

### Phase 1: Core Logic Porting (Completed)
- **VTT Parser**: Reusable utility in `src/lib/vtt-parser.ts`.
- **HTML Template**: Bosch-styled template in `src/templates/mm-template.html` using Handlebars.

### Phase 2: Skill Definition (Completed)
- **SKILL.md**: Defined in `product/mm-skill/SKILL.md` with structured JSON schema.
- **Business Rules**: Integrated email prediction and milestone categorization.

### Phase 3: Interactive Tooling (Completed)
- **Generator Script**: `src/tools/generate-mm-html.ts` using Handlebars.
- **Interactive Editor**: Vue.js editor in `src/templates/mm-editor.html`.
- **One-Click Publish Server**: Node.js server in `src/tools/editor-server.ts`.

---

## 3. Tech Stack
- **AI**: Gemini-3-flash-preview (via Gemini CLI).
- **Runtime**: Node.js / TypeScript / Express / Handlebars / tsx.
- **Styling**: Tailwind CSS.
- **Frontend**: Vue.js (CDN).

---

## 4. Success Criteria
- [x] Successful parsing of VTT transcripts.
- [x] Accurate JSON generation with email prediction (`FirstName.LastName@cn.bosch.com`).
- [x] Interactive editing of minutes via a browser-based Zero-Return workflow.
- [x] Generation of a high-quality, corporate-styled HTML file in `product/`.
- [x] Robust handling of complex Windows paths (OneDrive).
