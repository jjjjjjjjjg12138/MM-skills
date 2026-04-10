import fs from 'fs';
const template = fs.readFileSync('src/templates/mm-editor.html', 'utf-8');
const json = {
  "title": "Short exchange on BD task forces",
  "date": "2026-04-10",
  "meetingType": "exchange",
  "topicPurpose": "Discuss CV testing, bleed down correlations, and particle contamination in CCM for the BD task force.",
  "projectStatus": {
    "category": "Planning & Execution",
    "milestones": [
      { "label": "CV testing on short stacks", "status": "current" },
      { "label": "Particle analysis verification", "status": "pending" },
      { "label": "Post-mortem analysis on 50-piece batch", "status": "pending" }
    ]
  },
  "participants": {
    "host": [
      { "name": "GUO Jia", "dept": "C/HRR-JMPCN", "email": "Jia.Guo@cn.bosch.com" }
    ],
    "attendance": [
      { "name": "FENG Baiming", "dept": "RBCD/EFS2", "email": "Baiming.Feng@cn.bosch.com" }
    ]
  },
  "alignments": [
    "CV (Cyclic Voltammetry) scanning, poker, and bleed down testing will be conducted on short stacks to evaluate CCM electrochemical performance and membrane integrity.",
    "Short-circuit resistance derived from CV testing is strongly linearly correlated with bleed down voltage.",
    "Particle contamination on the CCM is hypothesized to be a key factor leading to membrane damage, lower short-circuit resistance, and higher BD NOK rates in the 300-day batch.",
    "Test data (CV, poker, bleed down) is valid and should be shared and discussed with the BD task force to evaluate CCM performance.",
    "Internal post-mortem analysis (e.g., SEM) can be conducted later on the 50 tested pieces, even though the supplier declined to provide a prior particle analysis report."
  ],
  "nextSteps": [
    { "action": "Double confirm with Wu Gong/Test Team whether CV testing will be performed on short stacks or long stacks.", "owner": "FENG Baiming", "date": "2026-04-14" },
    { "action": "Present the purpose and relevance of CV testing to the BD task force.", "owner": "FENG Baiming", "date": "2026-04-14" }
  ]
};
const output = template.replace('{{initial_json}}', JSON.stringify(json, null, 2));
fs.writeFileSync('playground/MM_Editor_Live.html', output);
console.log('Successfully created playground/MM_Editor_Live.html');
