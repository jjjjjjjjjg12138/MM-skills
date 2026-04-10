# Meeting Minutes AI - Project Skills & Rules

This document defines the core business logic and requirements for the Meeting Minutes AI application. These rules must be followed for all future updates and iterations.

## 1. Core Data Structure
The application generates structured meeting minutes with the following mandatory elements:
- **Title**: Meeting name.
- **Date**: Reference date (auto-extracted from file metadata or transcript).
- **Meeting Type**: Categories: `kick-off`, `regular review`, `exchange`, or typed `other`.
- **Topic/Purpose**: One-sentence summary.
- **Slides Link**: Manual input for presentation resources.
- **Project Status**: Hierarchical milestones organized into:
    - `Initiation`: target/scope fixed, requirement clarified, idea evaluated, Technology Feasibility, plant exchange, others.
    - `Planning & Execution`: work package defined, technical setup, POC, trail run/demo, optimization phase, validation, others.
    - `Launch`: deliver to one plant, validation, roll-out.
    - `Closing`: review, closing.
- **Participants**: Separated into `Host` and `Attendance`.
- **Alignments/Decisions**: List of statements/agreements.
- **Next Steps/OPLs**: Action items with `Responsible` and `Due Date`.

## 2. Business Logic & Automation
- **Email Prediction**: Automatically predict emails using the format: `FirstName.LastName@cn.bosch.com`.
- **Milestone Logic**: In the editor, selecting a milestone as "Current" must automatically mark all preceding milestones in that category as "Completed".
- **"Other" Flexibility**: All "Other" categories (Meeting Type, Project Status Category, Milestone Labels) must support manual text input.
- **Date Reference**: Use the uploaded file's `lastModified` date as the primary reference if no date is found in the transcript.

## 3. UI & UX Standards
- **Mandatory Review**: Users must go through an "Editing/Review" step after AI generation and before final publishing.
- **Visual Style**: Clean, corporate aesthetic using Bosch-inspired blue (`#0056b3`) and Tailwind CSS.
- **Export Format**: The final output must be a standalone HTML file using Tailwind CDN, ensuring it looks identical to the preview when uploaded to a corporate portal.

## 4. Technical Constraints
- **VTT Parsing**: Extract only the spoken text, ignoring sequence numbers and timestamps.
- **AI Model**: Use `gemini-3-flash-preview` for high-speed, structured JSON generation.
- **No External Assets**: All icons must use `lucide-react`. No local image files unless provided by the user.
