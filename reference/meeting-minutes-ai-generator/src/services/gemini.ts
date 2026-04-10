import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMeetingMinutes(transcript: string, dateHint?: string) {
  // Ensure transcript isn't excessively long for the prompt
  const safeTranscript = transcript.length > 100000 
    ? transcript.substring(0, 100000) + "... [Transcript truncated]" 
    : transcript;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following meeting transcript and generate structured meeting minutes in JSON format. 
    Focus on the key decisions, project status, and action items.
    
    Specific Instructions:
    1. Participants: Identify the host and attendees. For each person, provide their name, department (if mentioned), and email. 
       If the email is not in the transcript, predict it using the format: FirstName.LastName@cn.bosch.com (e.g., "John Doe" becomes "John.Doe@cn.bosch.com").
    2. Meeting Type: Choose from "kick-off", "regular review", "exchange", or provide a specific custom type if none of these fit.
    3. Project Status: Identify the current phase (Initiation, Planning & Execution, Launch & Closing, or Other) and the specific milestones.
    
    Reference Date: ${dateHint || "Not provided"} (Use this if the transcript doesn't specify a date)
    
    Transcript: ${safeTranscript}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          date: { type: Type.STRING },
          meetingType: { type: Type.STRING, description: "kick-off, regular review, exchange, or other" },
          topicPurpose: { type: Type.STRING, description: "one sentence general topic summary" },
          slidesLink: { type: Type.STRING },
          projectStatus: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING, enum: ["Initiation", "Planning & Execution", "Launch & Closing", "Other"] },
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    status: { type: Type.STRING, enum: ["completed", "current", "pending"] }
                  }
                }
              }
            }
          },
          participants: {
            type: Type.OBJECT,
            properties: {
              host: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    dept: { type: Type.STRING },
                    email: { type: Type.STRING }
                  }
                }
              },
              attendance: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    dept: { type: Type.STRING },
                    email: { type: Type.STRING }
                  }
                }
              }
            }
          },
          alignments: { type: Type.ARRAY, items: { type: Type.STRING } },
          nextSteps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                action: { type: Type.STRING },
                owner: { type: Type.STRING },
                date: { type: Type.STRING }
              }
            }
          },
          remarks: { type: Type.STRING }
        }
      }
    }
  });

  const text = response.text || "{}";
  try {
    // Remove markdown code blocks if present
    const cleanedText = text.replace(/```json\n?|```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse JSON from Gemini:", text);
    // Attempt to find JSON-like structure if parsing failed
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (innerError) {
        console.error("Failed to parse matched JSON:", innerError);
      }
    }
    throw new Error("Invalid response format from AI");
  }
}
