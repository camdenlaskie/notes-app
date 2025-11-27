import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Navbar from "@/components/ui/navbar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NotesProvider } from "@/components/contexts/notesContext";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notes App",
  description: "Notes App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NotesProvider>
            <SidebarProvider>
              <Navbar />
              <div className="fixed top-4 right-4">
                <ThemeToggle />
              </div>
              <SidebarTrigger />
              {children}
            </SidebarProvider>
          </NotesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
