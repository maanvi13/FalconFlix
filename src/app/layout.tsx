import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FALCONFLIX | The Final Season",
  description: "The official cinematic farewell platform for the Computer Science department. Relive the episodes, memories, and credits of our graduating super seniors. Streaming forever in Falcon Forum.",
  keywords: ["FalconFlix", "Computer Science Farewell", "Falcon Forum", "The Final Season", "College Farewell", "CS Class of 2026"],
  authors: [{ name: "Maanvi" }],
  openGraph: {
    title: "FALCONFLIX | The Final Season",
    description: "Streaming the memories of our Computer Science super seniors.",
    type: "website",
    siteName: "FalconFlix",
  },
  twitter: {
    card: "summary_large_image",
    title: "FALCONFLIX | The Final Season",
    description: "Streaming the memories of our Computer Science super seniors.",
  },
};

export const viewport: Viewport = {
  themeColor: "#e50914",
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="bg-primary text-white font-sans min-h-full flex flex-col selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
