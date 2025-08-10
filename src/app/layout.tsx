import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { FloatingParticles } from "@/components/ui/floating-particles";
import QueryProvider from "@/components/providers/QueryProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Neazmul Mowla - Research Assistant & ML Engineer",
  description: "Portfolio of Neazmul Mowla - Research Assistant specializing in Machine Learning, Deep Learning for Medical Applications, and Human-Computer Interaction",
  keywords: ["Machine Learning", "Deep Learning", "Medical Imaging", "Research", "Computer Science"],
  authors: [{ name: "Neazmul Mowla" }],
  openGraph: {
    title: "Neazmul Mowla - Research Assistant & ML Engineer",
    description: "Portfolio showcasing research in ML, medical applications, and HCI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen text-gray-900 dark:text-white">
              <FloatingParticles />
              <Navigation />
              <main className="pt-16">
                {children}
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
