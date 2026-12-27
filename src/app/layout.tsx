import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fontDisplay = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--font-display",
});
const fontMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

export const metadata: Metadata = {
	title: "Abhay Kumar",
	description:
		"Abhay Kumar is a Cloud & DevOps Engineer and Open Source contributor at CNCF.",
	metadataBase: new URL("https://abhaykumarhere.com"),
	openGraph: {
		title: "Abhay Kumar",
		description:
			"Abhay Kumar is a Cloud & DevOps Engineer and Open Source contributor at CNCF.",
		url: "https://abhaykumarhere.com",
		siteName: "Abhay Kumar",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth scroll-py-20">
			<body
				className={cn(
					"font-sans antialiased",
					fontSans.variable,
					fontDisplay.variable,
					fontMono.variable,
				)}
			>
				<noscript>
					<style>{".reveal{opacity:1;transform:none}"}</style>
				</noscript>
				<Navbar />
				{children}
				<Footer />
				<Toaster richColors />
				<Analytics />
			</body>
		</html>
	);
}
