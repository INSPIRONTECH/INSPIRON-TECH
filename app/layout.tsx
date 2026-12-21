import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://inspiron.tech"),
    title: "INSPIRON TECH | ERP Architect | Listed Manager.io Advisor",
    description: "I Don't Install Software. I Architect Logic. 14+ years IT infrastructure, 15+ industries, AquaOS V 6.0 commercial aquaculture intelligence, NBR/VAT-ready (Mushak 6.3), zero-loss migrations. 20+ active clients, 100+ migrations. 0.1% error tolerance.",
    keywords: "Manager.io Bangladesh, AquaOS, aquaculture ERP, cloud accounting, Manager.io advisor, NBR VAT compliance, Mushak 6.3, Tally migration, financial architecture, INSPIRON TECH, Dhaka",
    openGraph: {
        title: "INSPIRON TECH | ERP Architect | Listed Manager.io Advisor",
        description: "I Don't Install Software. I Architect Logic. 14+ years IT infrastructure, 15+ industries, AquaOS V 6.0, NBR/VAT (Mushak 6.3), 20+ active clients, 100+ migrations.",
        type: "website",
        locale: "en_BD",
        siteName: "INSPIRON TECH",
        url: "https://inspiron.tech",
    },
    twitter: {
        card: "summary_large_image",
        title: "INSPIRON TECH | ERP Architect | Listed Manager.io Advisor",
        description: "I Don't Install Software. I Architect Logic. Theory is Free. Logic is Expensive.",
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                {/* Favicon is handled automatically by app/icon.png */}
                {/* OpenGraph image is generated automatically by app/opengraph-image.tsx */}
                {/* Google Analytics */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-FWQ61RFPLX"></script>
                <script dangerouslySetInnerHTML={{
                    __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-FWQ61RFPLX');
                    `
                }} />
            </head>
            <body className="bg-deep-navy-black font-institutional text-institutional-white" suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
