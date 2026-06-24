import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TechbyHIT | Digital Marketing Excellence | Data-Driven Results",
  description:
    "TechbyHIT Digital Marketing Agency provides premium SEO, PPC, Social Media Marketing, Web Design, and Data Analytics services for businesses worldwide.",
  icons: {
    icon: "/IMG_6817.PNG",
    apple: "/IMG_6817.PNG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-brand-dark-navy text-slate-100 flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
