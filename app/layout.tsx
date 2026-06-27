import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AsgardeoProvider } from '@asgardeo/nextjs/server';
import "./globals.css";
const baseUrl = process.env.NEXT_PUBLIC_ASGARDEO_BASE_URL || "";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WSO2 Asgardeo + Next.js Starter Kit",
  description: "A clean B2C Starter Kit for Next.js App Router using official Asgardeo SDK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        <AsgardeoProvider 
        preferences={{
          theme: {
            inheritFromBranding: false
          }
        }}
        endpoints={
          {
            endSession: `${baseUrl}/oauth2/logout`
          }
        }
       
        >
          {children}
        </AsgardeoProvider>
      </body>
    </html>
  );
}