import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://path-omega-one.vercel.app"),

  title: {
    default: "PATH IAS Academy",
    template: "%s | PATH IAS Academy",
  },

  description:
    "PATH IAS Academy provides UPSC coaching, mentorship, test series and IAS preparation guidance.",

  openGraph: {
    title: "PATH IAS Academy",
    description:
      "PATH IAS Academy provides UPSC coaching, mentorship, test series and IAS preparation guidance.",
    url: "https://path-omega-one.vercel.app",
    siteName: "PATH IAS Academy",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">  <Navbar />
        {children}
        <Footer/>
        </body>
    </html>
  );
}
