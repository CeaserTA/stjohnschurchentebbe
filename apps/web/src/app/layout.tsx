import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "St. John's Parish Church, Entebbe",
  description:
    "A warm and welcoming parish family in Entebbe, growing together in faith, worship, and service to Christ.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
