import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Teklay Gereziher | Senior Full-Stack Engineer & System Architect",
  description: "Senior Full-Stack Engineer & System Architect with 6+ years specializing in ASP.NET Core, Angular 19+, Laravel, and Flutter. Delivering resilient enterprise platforms and high-throughput systems supporting 10,000+ daily transactions.",
  keywords: [
    "Teklay Gereziher",
    "Senior Software Engineer",
    "System Architect",
    "Freelance Software Engineer",
    "ASP.NET Core",
    "Angular 19",
    "Laravel",
    "Flutter",
    "Microservices",
    "High-Performance Web Applications"
  ],
  openGraph: {
    title: "Teklay Gereziher | Senior Full-Stack Engineer & System Architect",
    description: "Architecting resilient enterprise backends and high-performance web & mobile platforms.",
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
                  var theme = stored ? stored : 'light';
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
