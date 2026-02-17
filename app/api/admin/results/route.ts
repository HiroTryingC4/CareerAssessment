import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { localStore } from '@/lib/localStore';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const password = searchParams.get('password');

    // Simple password check
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if database is configured
    if (!process.env.POSTGRES_URL) {
      // Use in-memory storage for local development
      const assessments = localStore.getAssessments();
      const statistics = localStore.getStatistics();
      const yearStatistics = localStore.getYearStatistics();
      const totalAssessments = localStore.getTotalCount();

      return NextResponse.json({
        assessments,
        statistics,
        yearStatistics,
        totalAssessments,
        local: true
      });
    }

    // Get all assessments
    const { rows } = await sql`
      SELECT id, name, year_level, top_career, top_score, all_scores, created_at
      FROM assessments
      ORDER BY created_at DESC
    `;

    // Calculate career path statistics
    const careerStats: { [key: string]: number } = {};
    rows.forEach(row => {
      careerStats[row.top_career] = (careerStats[row.top_career] || 0) + 1;
    });

    const sortedStats = Object.entries(careerStats)
      .sort(([, a], [, b]) => b - a)
      .map(([career, count]) => ({ career, count }));

    // Calculate year level statistics
    const yearStats: { [key: string]: number } = {};
    rows.forEach(row => {
      yearStats[row.year_level] = (yearStats[row.year_level] || 0) + 1;
    });

    const yearStatistics = Object.entries(yearStats)
      .map(([year, count]) => ({ year, count }));

    return NextResponse.json({
      assessments: rows,
      statistics: sortedStats,
      yearStatistics,
      totalAssessments: rows.length
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch results' },
      { status: 500 }
    );
  }
}
