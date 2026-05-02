import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// loading custom fonts
const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "Dual-Layer Personal Vault",
	description:
		"Created for Dissertation puproses to support research: Design and Development of a Secure and User-Centric Web Application for the Management of Sensitive Personal Data with a Dual-Layer Coercion-Resistant Access Architecture",
};

// root layout wraps whole app - global stuff here
export default function RootLayout({ children }) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable}`} // apply fonts globally
		>
			<body>
				{/* render all pages inside */}
				{children}
			</body>
		</html>
	);
}
