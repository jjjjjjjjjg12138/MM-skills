export interface Participant {
  name: string;
  dept: string;
  email: string;
}

export interface Milestone {
  label: string;
  status: 'completed' | 'current' | 'pending';
}

export interface MeetingMinutes {
  title: string;
  date: string;
  meetingType: string;
  topicPurpose: string;
  slidesLink: string;
  projectStatus: {
    category: string;
    milestones: Milestone[];
  };
  participants: {
    host: Participant[];
    attendance: Participant[];
  };
  alignments: string[];
  nextSteps: {
    action: string;
    owner: string;
    date: string;
  }[];
  remarks: string;
}

export function formatParticipant(p: Participant): string {
  return `${p.name} (${p.dept}): ${p.email}`;
}

export function guessEmail(name: string): string {
  // Example: CAI Pei -> Pei.Cai@cn.bosch.com
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    const lastName = parts[0];
    const firstName = parts.slice(1).join('.');
    return `${firstName}.${lastName}@cn.bosch.com`;
  }
  return `${name}@cn.bosch.com`;
}

export function parseVTT(vttContent: string): string {
  // Simple VTT parser to extract text
  const lines = vttContent.split('\n');
  let transcript = '';
  let isContent = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.includes('-->')) {
      isContent = true;
      continue;
    }
    // Skip empty lines, sequence numbers, and metadata
    if (isContent && trimmed !== '' && !trimmed.match(/^\d+$/) && !trimmed.startsWith('WEBVTT')) {
      transcript += trimmed + ' ';
    }
  }
  
  // Truncate to a safe limit (e.g., 150k characters) to avoid output truncation
  const limit = 150000;
  if (transcript.length > limit) {
    return transcript.substring(0, limit) + "... [Transcript truncated due to length]";
  }
  
  return transcript.trim();
}
