import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function parseCV(text: string) {
  const prompt = `
    You are an expert CV parser. Extract the following information from the CV text below and return it as a JSON object.
    
    Structure:
    {
      "personalInfo": { "name": "", "email": "", "phone": "", "summary": "" },
      "experience": [ { "title": "", "company": "", "startDate": "", "endDate": "", "description": "" } ],
      "education": [ { "degree": "", "school": "", "year": "" } ],
      "skills": [ "skill1", "skill2" ]
    }

    CV Text:
    ${text}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function analyzeJobFit(cvData: any, jobDescription: string) {
  const prompt = `
    You are an expert career coach. Analyze the fit between the candidate's CV and the job description.
    
    CV Data:
    ${JSON.stringify(cvData)}

    Job Description:
    ${jobDescription}

    Return a JSON object with:
    - score: integer 0-100
    - strengths: array of strings (key matching skills/experiences)
    - gaps: array of strings (missing skills/experiences)
    - recommendations: array of actionable advice strings to improve the CV for this specific job.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function buildVoiceProfile(samples: string[]) {
  const prompt = `
    Analyze the writing style of the following text samples.
    
    Samples:
    ${samples.join("\n---\n")}

    Return a JSON object describing the style:
    - tone: string (e.g., "Professional", "Casual", "Direct")
    - sentenceLength: string (e.g., "Short", "Medium", "Complex")
    - vocabulary: string (e.g., "Simple", "Technical", "Sophisticated")
    - keywords: array of strings (frequently used words/phrases)
    - description: string (a summary of the style)
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function generateContent(cvData: any, jobDescription: string, voiceProfile: any, type: string) {
  const prompt = `
    Generate a ${type} for the following job application.
    
    Candidate CV:
    ${JSON.stringify(cvData)}

    Job Description:
    ${jobDescription}

    Voice Profile (mimic this style):
    ${JSON.stringify(voiceProfile)}

    Constraints:
    - Language: French (unless the job description is clearly English, then match the language).
    - Tone: Match the voice profile but keep it appropriate for a job application.
    - Length: Keep it concise (under 300 words for letters, under 200 for form answers).
    
    Return a JSON object:
    {
      "content": "The generated text..."
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}
