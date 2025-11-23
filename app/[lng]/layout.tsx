import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import Header from "@/components/core/Header";
import "../globals.css";
import {initTranslations} from "@/i18n/server";
import {getResolvedParams} from "@/lib/services";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "The Project"
};

export default async function RootLayout(props: {
    children: React.ReactNode;
    params: Promise<{ lng: "en" | "ru" }>;
}) {
    const { children, params } = props;
    const locale = await getResolvedParams(params);

    return (
        <html lang={locale}>
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <Header locale={locale}/>
        <div className="p-8">
            {children}
        </div>
        </body>
        </html>
    );
}
