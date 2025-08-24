import { Nunito_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import PlaneContextProvider from "@/context/PlaneContext";
const nunito_sans = Nunito_Sans({
  subsets: ["latin"],weight:["400"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Online Flight Booking",
  description: "flight booking make easy",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${nunito_sans.className} ${geistMono.variable} antialiased scrollbar-hide`}
      >
        <PlaneContextProvider>
        {children}
        </PlaneContextProvider>
      </body>
    </html>
  );
}
