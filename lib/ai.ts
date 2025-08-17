// import { GoogleGenerativeAI } from "@google/generative-ai"

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

// interface ParsedTask {
//   task: string
//   due_date: string | null
// }

// /**
//  * Parse natural language text into structured tasks.
//  * @param input User's free-form sentence
//  */
// export async function parseTasks(input: string): Promise<ParsedTask[]> {
//   try {
//     // Use a supported Gemini Flash model
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

//     const prompt = `
// You are a task extraction assistant. 
// The user will provide a free-form sentence about their tasks. 
// Extract tasks and optional due dates into JSON.

// Rules:
// - Output ONLY valid JSON (no extra commentary).
// - Use date format: "DD-MM-YYYY".
// - If no due date is found, set "due_date": null.
// - Format:
// [
//   { "task": string, "due_date": "DD-MM-YYYY" | null }
// ]

// Now parse this input:
// "${input}"
// `

//     const result = await model.generateContent(prompt)
//     const text = result.response.text()

//     // Remove all backticks and trim whitespace
//     const cleanedText = text.replace(/`/g, "").trim()

//     // Extract first JSON array/object from the cleaned text
//     const jsonMatch = cleanedText.match(/(\[[\s\S]*\]|\{[\s\S]*\})/)

//     if (!jsonMatch) {
//       console.error("No valid JSON found in Gemini output:", cleanedText)
//       return []
//     }

//     try {
//       const parsed: ParsedTask[] = JSON.parse(jsonMatch[0])
//       return parsed
//     } catch (jsonError) {
//       console.error("Failed to parse JSON from Gemini:", jsonError, "Text:", jsonMatch[0])
//       return []
//     }
//   } catch (error) {
//     console.error("Error parsing tasks with Gemini:", error)
//     return []
//   }
// }

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface ParsedTask {
  task: string;
  due_date: string | null;
}

/**
 * Parse natural language text into structured tasks.
 * @param input User's free-form sentence
 */
export async function parseTasks(input: string): Promise<ParsedTask[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are a task extraction assistant. The user will provide a general description of tasks, e.g., "Plan my weekend".

Instructions:
- Extract multiple tasks from the input, even if the input is vague.
- Output ONLY valid JSON in an array.
- Each task object must have:
  - "task": string, the task description
  - "due_date": string in "DD-MM-YYYY" format, or null if unknown
- If no due date is found, set "due_date": null.
- Example output:
[
  { "task": "Buy groceries", "due_date": "17-08-2025" },
  { "task": "Plan hiking trip", "due_date": null }
]

Now parse this input:
"${input}"
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Remove backticks and trim
    const cleanedText = text.replace(/`/g, "").trim();

    // Extract first JSON array/object
    const jsonMatch = cleanedText.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);

    if (!jsonMatch) {
      console.error("No valid JSON found in Gemini output:", cleanedText);
      return [];
    }

    try {
      const parsed: ParsedTask[] = JSON.parse(jsonMatch[0]);
      // Ensure each task has a due_date key
      return parsed.map((t) => ({
        task: t.task || "Unnamed Task",
        due_date: t.due_date || null,
      }));
    } catch (jsonError) {
      console.error("Failed to parse JSON from Gemini:", jsonError, "Text:", jsonMatch[0]);
      return [];
    }
  } catch (error) {
    console.error("Error parsing tasks with Gemini:", error);
    return [];
  }
}
