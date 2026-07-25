import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { ThirdPartyErrorSuppression } from "@/components/third-party-error-suppression";

const brockmann = localFont({
  src: [
    {
      path: "../../public/fonts/Brockmann-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Brockmann-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Brockmann-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-brockmann",
});

export const metadata: Metadata = {
  title: "Evergreen Diagnostic & Polyclinic",
  description: "Evergreen Diagnostic & Polyclinic showcases doctors, test offerings, and online consultation enquiries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(brockmann.variable)} suppressHydrationWarning>
      <body className={cn(brockmann.className)} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ThirdPartyErrorSuppression />
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}