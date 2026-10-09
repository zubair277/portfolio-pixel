import type { Metadata } from "next";
import "./globals.css";
import { Computer } from "../components/Computer";
export const metadata: Metadata = {
  title: {
    default: "James Mahy - Full Stack Engineer, 20 years, Bristol UK",
    template: "%s | James Mahy",
  },
  description:
    "Full Stack Engineer with 20 years experience from Bristol, UK. React, React Native, Node and TypeScript.",
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Computer>{children}</Computer>
      </body>
    </html>
  );
}
