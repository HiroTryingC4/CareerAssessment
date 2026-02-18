import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { localStore } from '@/lib/localStore';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    // Simple password check
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if database is configured
    if (!process.env.DATABASE_URL) {
      // Clear in-memory storage for local development
      localStore.clear();
      return NextResponse.json({ success: true, local: true });
    }

    const sql = neon(process.env.DATABASE_URL);

    // Delete all assessments
    await sql`DELETE FROM assessments`;

    // Reset the ID sequence
    await sql`ALTER SEQUENCE assessments_id_seq RESTART WITH 1`;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to reset data' },
      { status: 500 }
    );
  }
}
