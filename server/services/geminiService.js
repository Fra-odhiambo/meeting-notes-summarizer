// This file is the ONLY place in the app that talks to the Gemini API.
// Keeping it isolated like this means: if you ever want to switch AI
// providers again, or tweak the prompt, there's exactly one file to touch.
//
// We're calling Gemini's REST API directly with the built-in `fetch`
// function (Node 18+ includes fetch globally) instead of installing an
// extra SDK package — one less thing that can go wrong during setup.

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const SYSTEM_PROMPT = `You are an assistant that turns raw meeting notes or transcripts into structured output.

Given the meeting notes, produce a JSON object with exactly these fields:
- "summary": a concise 3-6 sentence paragraph summarizing what the meeting was about and what was discussed.
- "actionItems": an array of strings, each a specific, actionable task that was assigned or implied. Include who owns it if that's mentioned in the notes (e.g. "Sarah to send the updated budget by Friday"). If there are none, return an empty array.
- "decisions": an array of strings, each a concrete decision that was reached during the meeting. If there are none, return an empty array.

Respond with ONLY the JSON object. No markdown formatting, no code fences, no preamble or explanation.`;

/**
 * Sends meeting notes to Gemini and gets back a structured summary.
 * @param {string} notesText - the raw meeting notes/transcript
 * @returns {Promise<{summary: string, actionItems: string[], decisions: string[]}>}
 */
export async function generateSummary(notesText) {
  const response = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: 'user',
          parts: [{ text: notesText }],
        },
      ],
      generationConfig: {
        // Tells Gemini to return valid JSON rather than plain text.
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errorBody}`);
  }

  const data = await response.json();

  // Gemini's response shape: data.candidates[0].content.parts[0].text
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) {
    throw new Error('Gemini returned an unexpected response shape: ' + JSON.stringify(data));
  }

  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    throw new Error('Gemini returned a response that could not be parsed as JSON: ' + rawText);
  }

  return {
    summary: parsed.summary || '',
    actionItems: Array.isArray(parsed.actionItems) ? parsed.actionItems : [],
    decisions: Array.isArray(parsed.decisions) ? parsed.decisions : [],
  };
}
