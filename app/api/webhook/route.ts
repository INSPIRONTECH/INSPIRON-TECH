import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const APP_SECRET = process.env.WHATSAPP_APP_SECRET;
const ALERT_RECIPIENT = process.env.WHATSAPP_RECIPIENT;

const PRIORITY_KEYWORDS = ['audit', 'crore', 'migrate', 'vat', 'aquaos', 'pond', 'fcr', 'fish'];

function verifyMetaSignature(rawBody: string, headerValue: string | null, secret: string): boolean {
  if (!headerValue || !headerValue.startsWith('sha256=')) return false;
  const providedHex = headerValue.slice('sha256='.length).trim();
  const expectedHex = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  const providedBuf = Buffer.from(providedHex, 'hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (providedBuf.length === 0 || providedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && VERIFY_TOKEN && token === VERIFY_TOKEN) {
    console.log('[WhatsApp Webhook] Subscription verified');
    return new NextResponse(challenge, { status: 200 });
  }
  return new NextResponse('Forbidden', { status: 403 });
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-hub-signature-256');

    if (!APP_SECRET || !verifyMetaSignature(rawBody, signature, APP_SECRET)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = JSON.parse(rawBody);
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0]?.value;

    if (change?.messages && Array.isArray(change.messages)) {
      const displayName = String(change.contacts?.[0]?.profile?.name || 'Unknown').slice(0, 120);

      for (const msg of change.messages) {
        const msgId = typeof msg?.id === 'string' ? msg.id : 'n/a';
        const from = typeof msg?.from === 'string' ? msg.from : '';
        const userId = typeof msg?.user_id === 'string' ? msg.user_id : from;
        const rawText = String(msg?.text?.body || msg?.interactive?.button_reply?.title || '').slice(0, 1000);
        const lower = rawText.toLowerCase();

        console.log(`[WhatsApp Webhook] Processed message id=${msgId}`);

        const isPriority = PRIORITY_KEYWORDS.some((kw) => lower.includes(kw));

        if (isPriority && ACCESS_TOKEN && PHONE_NUMBER_ID) {
          await sendTemplateResponse(userId, 'Valued Client');
          if (ALERT_RECIPIENT) {
            await sendPriorityAlert(ALERT_RECIPIENT, userId, rawText);
          }
        }

        upsertToNotion(userId, displayName, from, rawText).catch(() =>
          console.error('[WhatsApp Webhook] CRM upsert failed')
        );
      }
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    console.error('[WhatsApp Webhook] Invalid payload');
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}

async function sendTemplateResponse(to: string, name: string) {
  const url = `https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`;
  await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: 'welcome_message__english',
        language: { code: 'en' },
        components: [{ type: 'body', parameters: [{ type: 'text', text: name }] }],
      },
    }),
  });
}

async function sendPriorityAlert(to: string, clientId: string, text: string) {
  const url = `https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`;
  await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: {
        body: `⚡ INSPIRON PRIORITY INQUIRY\nSender ID: ${clientId}\nExcerpt: "${text.slice(0, 160)}"\nAction: Direct Architect Review.`,
      },
    }),
  });
}

async function upsertToNotion(bsuid: string, displayName: string, phone: string, lastMessage: string) {
  const dbId = process.env.NOTION_LEADS_DB_ID;
  const apiKey = process.env.NOTION_API_KEY;
  if (!dbId || !apiKey) return;

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
    'Notion-Version': '2022-06-28',
  };

  const queryRes = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      filter: { property: 'contact_bsuid', title: { equals: bsuid } },
    }),
  });
  const queryData = await queryRes.json();
  const existing = queryData.results?.[0];

  const properties = {
    contact_bsuid: { title: [{ text: { content: bsuid.slice(0, 120) } }] },
    display_name: { rich_text: [{ text: { content: displayName.slice(0, 120) } }] },
    phone: { phone_number: phone.slice(0, 30) || null },
    last_message: { rich_text: [{ text: { content: lastMessage.slice(0, 200) } }] },
    timestamp: { date: { start: new Date().toISOString() } },
  };

  if (existing) {
    await fetch(`https://api.notion.com/v1/pages/${existing.id}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ properties }),
    });
  } else {
    await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers,
      body: JSON.stringify({ parent: { database_id: dbId }, properties }),
    });
  }
}
