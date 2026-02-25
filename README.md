# Pronto - AI Job Application Assistant

Pronto is a SaaS tool for job seekers to parse resumes, analyze job fit, and generate personalized cover letters using AI.

## Features

- **CV Import & Parsing**: Upload PDF resumes and automatically extract structured data (Experience, Education, Skills).
- **Job Fit Analysis**: Compare your CV against a job description to get a match score and actionable recommendations.
- **Voice Profile**: Analyze your writing style from past examples to generate content that sounds like you.
- **Content Generation**: Generate cover letters, LinkedIn messages, and application answers tailored to the job and your voice.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: Node.js, Express, Better-SQLite3
- **AI**: Google Gemini API
- **Tooling**: Vite, TypeScript

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Ensure `.env` contains:
    ```
    GEMINI_API_KEY=your_api_key
    ```
    (In AI Studio, this is handled automatically).

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    This starts both the Express backend and the Vite frontend dev server.

4.  **Database**:
    The SQLite database (`pronto.db`) is automatically initialized on the first run.

## Seeding Data

To populate the database with sample data (User, CV, Voice Profile):

```bash
npx tsx scripts/seed.ts
```

## License

Apache-2.0
