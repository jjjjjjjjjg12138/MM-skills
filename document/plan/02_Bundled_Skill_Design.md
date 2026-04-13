# Design Spec: Agent-Agnostic Bundled MM-Skill

## Objective
Transform the fragmented `mm-skill` into a set of standalone, zero-dependency JavaScript bundles. This allows any AI agent to use the skill immediately using only a standard `node` environment, without requiring `npm install`, `tsx`, or any pre-installed libraries.

## Architecture

### 1. Bundling Strategy (Option 2: Separate Targeted Bundles)
We will use `esbuild` to compile the TypeScript source files and their NPM dependencies (`express`, `handlebars`, `turndown`) into self-contained CommonJS or ESM files.

### 2. Components
| Bundle File | Source Entry | Dependencies Included | Purpose |
| :--- | :--- | :--- | :--- |
| `product/mm-skill/dist/mm-generator.js` | `src/tools/generate-mm-html.ts` | `handlebars`, `vtt-parser.ts`, `mm-template.html` | Parses VTT and generates the final Bosch-styled HTML. |
| `product/mm-skill/dist/mm-editor-server.js` | `src/tools/editor-server.ts` | `express`, `mm-editor.html`, `generate-mm-html.ts` | Runs the interactive Vue.js editor and handles "One-Click Publish". |
| `product/mm-skill/dist/mm-to-markdown.js` | `src/tools/html-to-markdown.ts` | `turndown` | Converts the generated HTML into a clean Markdown document. |

### 3. Key Improvements for Agents
- **Static Asset Injection**: Templates (`.html`) currently read from disk will be **inlined** into the JS bundles using esbuild's `text` loader. This removes the need for relative path management for templates.
- **Zero Configuration**: A new agent only needs the `product/mm-skill/dist/` folder and `SKILL.md`.
- **Command Simplicity**: Replaces `node --import tsx src/tools/...` with standard `node dist/...`.

## Workflow
1. **Developer Build**: Run a build script to generate the `dist/` files.
2. **Distribution**: The `product/mm-skill/` directory is shipped with the `dist/` folder.
3. **Execution**: The Agent identifies the tools in `dist/` and executes them directly.

## Success Criteria
- [x] `dist/mm-generator.js` runs successfully without `node_modules`.
- [x] `dist/mm-editor-server.js` starts the server and serves the inlined editor template.
- [x] `SKILL.md` is updated to point to the new `dist/` entry points.

## Error Handling
- Bundles will include basic error logging to help the Agent diagnose issues (e.g., missing input files).
- Since bundles are self-contained, "Module Not Found" errors are eliminated.

## Fail-Safe Architecture

### 1. Smart Pathing (User-Centric Output)
To reduce manual path management for Agents, the skill now implements **Smart Pathing**. If an output path is not provided, the tools will automatically default to the same directory and base name as the input source (e.g., `input.vtt` -> `input.html`).

### 2. Auto-Web with Chat Fallback (Robust Execution)
The `mm-editor-server` is designed for **Self-Driving Robustness**:
- **Automatic Launch**: Agents should attempt to launch the `editor-server` as the primary refinement interface.
- **Fail-Safe Detection**: If the server fails to start (e.g., Port 3000 is already in use, or OS restrictions), it will print a specific error message and exit with **Code 1**.
- **Agent Intelligence**: The Agent detects the non-zero exit code and automatically falls back to **Chat-Based Refinement**, ensuring the workflow never stalls.

### 3. Improved Error Reporting
- The `editor-server` now captures and prints specific error details (e.g., "EADDRINUSE") to `stderr`.
- This allows Agents to distinguish between "User Cancelled" (Exit 0) and "System Failure" (Exit 1).
