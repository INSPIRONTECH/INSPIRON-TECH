import { NextRequest, NextResponse } from 'next/server';
import { saveToNotion, notifyWhatsApp } from '@/lib/notifications';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const hits = (rateBuckets.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (hits.length >= RATE_LIMIT_MAX) {
        rateBuckets.set(ip, hits);
        return true;
    }
    hits.push(now);
    rateBuckets.set(ip, hits);
    return false;
}

function clamp(value: unknown, maxLen: number): string {
    return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

export async function POST(request: NextRequest) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (isRateLimited(ip)) {
        return NextResponse.json(
            { success: false, error: 'Too many requests. Please try again later.' },
            { status: 429 }
        );
    }

    const DATABASE_ID = process.env.NOTION_CLIENT_FEEDBACK_DB_ID;
    if (!DATABASE_ID) {
        return NextResponse.json(
            { success: false, error: 'Feedback intake temporarily unavailable.' },
            { status: 503 }
        );
    }

    try {
        const data = await request.json();

        // Silent honeypot guard against automated spam bots
        if (typeof data?.website_url === 'string' && data.website_url.trim().length > 0) {
            return NextResponse.json({ success: true });
        }

        const businessName = clamp(data?.businessName, 150) || 'Unknown';
        const contactPerson = clamp(data?.contactPerson, 120);
        const email = clamp(data?.email, 150);
        const rawPhone = clamp(data?.phone, 30);
        const normalizedPhone = rawPhone.startsWith('01') ? '+88' + rawPhone : rawPhone;
        const customizationRequirements = clamp(data?.customizationRequirements, 2000) || 'N/A';
        const receivedSupport = clamp(data?.receivedSupport, 20);
        const budget = clamp(data?.budget, 40);

        const properties: Record<string, unknown> = {
            'Business Name': {
                title: [{ text: { content: businessName } }],
            },
            'Contact Person': {
                rich_text: [{ text: { content: contactPerson } }],
            },
            'Email': { email: email || null },
            'Phone': {
                phone_number: normalizedPhone || null,
            },
            'Received Support': {
                select: { name: receivedSupport === 'yes' ? 'Yes' : receivedSupport === 'no' ? 'No' : 'Minimal' },
            },
            'Customization Requirements': {
                rich_text: [{ text: { content: customizationRequirements } }],
            },
            'Status': { select: { name: 'New' } },
            'Priority': { select: { name: customizationRequirements !== 'N/A' ? 'High' : 'Medium' } },
        };

        if (budget) {
            const budgetMap: Record<string, string> = {
                '5k-15k': '5k-15k',
                '15k-50k': '15k-50k',
                '50k-100k': '50k+',
                '100k+': '50k+',
                'not-sure': 'Not sure',
            };
            properties['Budget Range'] = { select: { name: budgetMap[budget] || 'Not sure' } };
        }

        const notionPageId = await saveToNotion(properties, DATABASE_ID);

        const message = [
            '🔔 NEW CLIENT FEEDBACK',
            '',
            `*Business:* ${businessName}`,
            `*Contact:* ${contactPerson} (${normalizedPhone || 'n/a'})`,
            `*Budget:* ${budget || 'Not specified'}`,
            '',
            customizationRequirements.slice(0, 150),
            '',
            `📋 Notion: https://notion.so/${notionPageId.replace(/-/g, '')}`,
        ].join('\n');

        await notifyWhatsApp(message);

        return NextResponse.json({ success: true, notionPageId });
    } catch {
        console.error('[client-feedback] Submission failed');
        return NextResponse.json(
            { success: false, error: 'Submission could not be processed. Please contact WhatsApp +880 1719-300849.' },
            { status: 500 }
        );
    }
}
