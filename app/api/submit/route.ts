import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { localStore } from '@/lib/localStore';

export async function POST(request: Request) {
  try {
    const { name, yearLevel, answers, topCareer, topScore, allScores } = await request.json();

    // Check if database is configured
    if (!process.env.DATABASE_URL) {
      // In local development without database, use in-memory storage
      localStore.addAssessment({
        name,
        year_level: yearLevel,
        answers,
        top_career: topCareer,
        top_score: topScore,
        all_scores: allScores
      });
      console.log('Local mode: Assessment submitted by', name, yearLevel, 'Result:', topCareer);
      return NextResponse.json({ success: true, local: true });
    }

    const sql = neon(process.env.DATABASE_URL);

    // Create table if it doesn't exist
    await sql`
      CREATE TABLE IF NOT EXISTS assessments (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        year_level VARCHAR(50) NOT NULL,
        answers JSONB NOT NULL,
        top_career VARCHAR(255) NOT NULL,
        top_score INTEGER NOT NULL,
        all_scores JSONB NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Insert the assessment result
    await sql`
      INSERT INTO assessments (name, year_level, answers, top_career, top_score, all_scores)
      VALUES (${name}, ${yearLevel}, ${JSON.stringify(answers)}, ${topCareer}, ${topScore}, ${JSON.stringify(allScores)})
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to save assessment' },
      { status: 500 }
    );
  }
}
