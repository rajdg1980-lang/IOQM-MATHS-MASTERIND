import { GoogleGenAI, Type } from "@google/genai";
import type { Question, Difficulty } from '../types';

const getDifficulty = (level: number): Difficulty => {
  if (level <= 250) return 'Easy';
  if (level <= 650) return 'Medium';
  return 'Hard';
};

const questionSchema = {
    type: Type.OBJECT,
    properties: {
        level: { type: Type.NUMBER },
        difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
        question: { type: Type.STRING, description: "The mathematical question text, using LaTeX for formulas (e.g., $x^2+y^2=z^2$)." },
        correctAnswer: { type: Type.STRING, description: "The exact, simplified correct answer as a string (e.g., '42', 'x=5', '3*sqrt(2)')." },
        explanation: { type: Type.STRING, description: "A detailed, step-by-step solution to the problem, using LaTeX for formulas." },
    },
    required: ['level', 'difficulty', 'question', 'correctAnswer', 'explanation'],
};

export const generateQuestion = async (level: number): Promise<Question> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const difficulty = getDifficulty(level);

  const prompt = `
    You are a highly skilled math tutor AI. Your task is to generate a unique IOQM-style question for a sequential math game where the user inputs the answer directly.

    **Question Number:** ${level}
    **Difficulty:** ${difficulty}

    **Instructions:**
    1.  Create a single, unique question suitable for the given question number and difficulty. The question should be solvable in 2-5 minutes.
    2.  Topics can include: Algebra, Geometry, Number Theory, Combinatorics, and Inequalities.
    3.  Ensure the question is progressively harder than previous questions.
    4.  Provide the exact, simplified correct answer as a string. For example, if the answer is 42, the value should be "42". The answer should be in a format that a user can easily type.
    5.  Write a clear, step-by-step explanation for the solution.
    6.  **Crucially, use LaTeX for all mathematical notation, enclosing inline math in single dollar signs ($...$) and display math in double dollar signs ($$...$$).**
    7.  **CRITICAL REQUIREMENT:** The 'question' text field in the JSON output **MUST** be a single, continuous string. Do not use any newline characters (like \\n) or HTML line breaks (like <br>). The entire question must be one single paragraph.
    8.  Return the output in the specified JSON format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: questionSchema,
    },
  });

  const text = response.text.trim();
  try {
    const parsedJson = JSON.parse(text);
    if (!('level' in parsedJson)) {
        parsedJson.level = level;
    }
    return parsedJson as Question;
  } catch (e) {
    console.error("Failed to parse Gemini response:", text);
    throw new Error("Received malformed data from the AI. Please try again.");
  }
};
