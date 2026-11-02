import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

const ANSWER_SCORES = {
  strongly_a: 1,
  slightly_a: 2,
  slightly_b: 3,
  strongly_b: 4,
};

function scoreFor(answer) {
  if (answer == null || answer === '') return null;
  return ANSWER_SCORES[answer] ?? null;
}

async function insertRow(supabaseAdmin, table, row) {
  const { error, count } = await supabaseAdmin.from(table).insert(row, { count: 'exact' });
  if (error || !count) {
    throw new Error(error?.message || `Could not save to ${table}`);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, name, source, details } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    if (source === 'survey') {
      const answers = details?.answers || {};
      await insertRow(supabaseAdmin, 'survey_responses', {
        name: name || null,
        email,
        q1: scoreFor(answers[1] || answers['1']),
        q2: scoreFor(answers[2] || answers['2']),
        q3: scoreFor(answers[3] || answers['3']),
        q4: scoreFor(answers[4] || answers['4']),
        q5: scoreFor(answers[5] || answers['5']),
        q6: scoreFor(answers[6] || answers['6']),
        q7: scoreFor(answers[7] || answers['7']),
        q8: scoreFor(answers[8] || answers['8']),
        q9: scoreFor(answers[9] || answers['9']),
        q10: scoreFor(answers[10] || answers['10']),
        selfPreference: details?.similarity || null,
        experience: details?.experience || null,
        leadershipLevel: details?.leadership_level || null,
      });
    } else {
      const chapters = Array.isArray(details?.chapters)
        ? details.chapters.join(', ')
        : details?.chapters || null;
      await insertRow(supabaseAdmin, 'trail_marker_signups', {
        name: name || null,
        email,
        chapters,
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Server error' },
      { status: 500 }
    );
  }
}
