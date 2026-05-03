import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { seedAdmin } from "@/lib/auth/seed";
import { TooltipProvider } from "@/components/ui/tooltip";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
	title: "Evergreen Diagnostic",
	description: "Evergreen Diagnostic management platform",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	seedAdmin()
	return (
		<html lang="en" className={cn("font-sans", geist.variable)}>
			<body>
				<TooltipProvider>{children}</TooltipProvider>
			</body>
		</html>
	);
}
