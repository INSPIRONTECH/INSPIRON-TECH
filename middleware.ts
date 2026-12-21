import { NextRequest, NextResponse } from 'next/server';

function constantTimeEquals(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const hostname = req.headers.get('host') || '';

    // 1. Guard /audit-vault with a cookie-based token check
    //    (browser GETs never carry custom headers — cookie is the only reliable mechanism)
    if (pathname.startsWith('/audit-vault')) {
        const token = req.cookies.get('audit_token')?.value || '';
        const expected = process.env.AUDIT_TOKEN || '';
        if (!token || !expected || !constantTimeEquals(token, expected)) {
            return NextResponse.redirect(new URL('/401', req.url));
        }
    }

    // 2. Route brand.inspiron.tech to the n-Law Brand Geometry Lab
    if (hostname.includes('brand.')) {
        const suffix = pathname === '/' ? '' : pathname;
        return NextResponse.rewrite(new URL(`/n-law${suffix}`, req.url));
    }

    // 3. Default: pass through
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
