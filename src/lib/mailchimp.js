import crypto from 'crypto';

function mailchimpConfig() {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  if (!apiKey || !audienceId) {
    throw new Error('Mailchimp is not connected yet.');
  }
  const server = apiKey.split('-').pop();
  if (!server || server === apiKey) {
    throw new Error('Mailchimp is not connected yet.');
  }
  return { apiKey, audienceId, server };
}

async function mailchimpError(response) {
  try {
    const data = await response.json();
    return data.detail || data.title || `Mailchimp request failed (${response.status})`;
  } catch {
    return `Mailchimp request failed (${response.status})`;
  }
}

export async function addMailchimpSubscriber({ email, name }) {
  const { apiKey, audienceId, server } = mailchimpConfig();
  const hash = crypto.createHash('md5').update(email).digest('hex');
  const response = await fetch(
    `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members/${hash}?skip_merge_validation=true`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: email,
        status_if_new: 'subscribed',
        merge_fields: name ? { FNAME: name } : {},
      }),
    }
  );

  if (!response.ok) {
    console.error('Mailchimp subscriber error:', await mailchimpError(response));
    throw new Error('Could not add this email to Mailchimp.');
  }
}

