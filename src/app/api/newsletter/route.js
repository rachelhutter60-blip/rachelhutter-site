import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { addMailchimpSubscriber } from '@/lib/mailchimp';

const LISTEN_PATH = '/listen';
const SOURCE = 'newsletter';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const name = typeof body.name === 'string' ? body.name.trim() : '';

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdmin();
    const { data: existing, error: lookupError } = await supabaseAdmin
      .from('signups')
      .select('id')
      .eq('source', SOURCE)
      .ilike('email', email)
      .limit(1);

    if (lookupError) {
      throw new Error(lookupError.message);
    }

    if (!existing?.length) {
      const { error: insertError } = await supabaseAdmin.from('signups').insert({
        email,
        name: name || null,
        source: SOURCE,
        details: { reward: 'chapter-audio' },
      });
      if (insertError) {
        throw new Error(insertError.message);
      }
    }

    await addMailchimpSubscriber({ email, name });

    return NextResponse.json({ success: true, listenPath: LISTEN_PATH });
  } catch (err) {
    console.error('Newsletter signup error:', err);
    const message = err instanceof Error && err.message === 'Mailchimp is not connected yet.'
      ? 'You were added to the list, but Mailchimp is not connected yet.'
      : 'I could not add you to the list just now. Please try again.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
