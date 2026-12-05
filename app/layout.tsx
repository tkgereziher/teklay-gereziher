import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://teklay-gereziher.vercel.app"),
  title: "Teklay Gereziher | Senior Full-Stack Engineer (.NET & React)",
  description:
    "Senior full-stack engineer and technical lead with 6+ years of experience building enterprise platforms with C#, ASP.NET Core, React, and TypeScript.",
  keywords: [
    "Teklay Gereziher",
    "Senior Software Engineer",
    "Full-Stack Engineer",
    "Technical Lead",
    ".NET",
    "ASP.NET Core",
    "C#",
    "React",
    "Next.js",
    "TypeScript",
    "Microservices",
  ],
  openGraph: {
    title: "Teklay Gereziher | Senior Full-Stack Engineer (.NET & React)",
    description:
      "Technical lead building enterprise platforms with ASP.NET Core and React.",
    url: "https://teklay-gereziher.vercel.app",
    siteName: "Teklay Gereziher Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('tk-theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = stored ? stored : (prefersDark ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
