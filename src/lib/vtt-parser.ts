/**
 * Simple VTT parser to extract text from a transcript.
 * It removes timestamps, sequence numbers, and WEBVTT headers.
 */
export function parseVTT(vttContent: string): string {
  if (!vttContent) return '';

  const lines = vttContent.split(/\r?\n/);
  let transcript = '';
  let isContent = false;

  for (const line of lines) {
    const trimmed = line.trim();
    
    // Check for timestamps (e.g., 00:00:00.000 --> 00:00:04.000)
    if (trimmed.includes('-->')) {
      isContent = true;
      continue;
    }

    // Skip empty lines, sequence numbers, and WEBVTT header
    if (
      isContent && 
      trimmed !== '' && 
      !/^\d+$/.test(trimmed) && 
      !trimmed.startsWith('WEBVTT')
    ) {
      // Clean up potential Microsoft Teams artifacts like <v Speaker Name>
      const cleanedLine = trimmed.replace(/<v [^>]+>/g, '').replace(/<\/v>/g, '');
      transcript += cleanedLine + ' ';
    }
  }

  return transcript.trim();
}
