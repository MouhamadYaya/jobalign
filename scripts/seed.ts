import db, { initDb } from '../src/db/index.js';
import bcrypt from 'bcryptjs';

async function seed() {
  console.log('Seeding database...');
  initDb();

  // Create User
  const email = 'demo@example.com';
  const password = 'password123';
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const userStmt = db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
    const userInfo = userStmt.run(email, hashedPassword);
    const userId = userInfo.lastInsertRowid;
    console.log(`Created user: ${email} (ID: ${userId})`);

    // Create CV
    const cvData = {
      personalInfo: {
        name: "Alex Dupont",
        email: "alex.dupont@example.com",
        phone: "+33 6 12 34 56 78",
        summary: "Product Manager with 5 years of experience in SaaS."
      },
      experience: [
        {
          title: "Senior Product Manager",
          company: "TechFlow",
          startDate: "2021",
          endDate: "Present",
          description: "Led the launch of 3 major features. Increased user retention by 15%."
        },
        {
          title: "Product Owner",
          company: "WebSolutions",
          startDate: "2018",
          endDate: "2021",
          description: "Managed backlog for a team of 8 developers."
        }
      ],
      education: [
        {
          degree: "Master in Management",
          school: "HEC Paris",
          year: "2018"
        }
      ],
      skills: ["Product Management", "Agile", "JIRA", "User Research", "SQL"]
    };

    const cvStmt = db.prepare('INSERT INTO user_cvs (user_id, raw_text, structured_data) VALUES (?, ?, ?)');
    cvStmt.run(userId, "Raw CV text placeholder", JSON.stringify(cvData));
    console.log('Created sample CV');

    // Create Voice Profile
    const voiceProfile = {
      tone: "Professional and Direct",
      sentenceLength: "Medium",
      vocabulary: "Business-oriented",
      keywords: ["strategic", "efficient", "collaborative"],
      description: "Concise and action-oriented style."
    };
    const samples = ["Hello team, here is the update.", "I propose we move forward with option B."];

    const voiceStmt = db.prepare('INSERT INTO voice_profiles (user_id, sample_texts, style_params) VALUES (?, ?, ?)');
    voiceStmt.run(userId, JSON.stringify(samples), JSON.stringify(voiceProfile));
    console.log('Created sample Voice Profile');

  } catch (err: any) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      console.log('User already exists, skipping seed.');
    } else {
      console.error('Error seeding database:', err);
    }
  }
}

seed();
