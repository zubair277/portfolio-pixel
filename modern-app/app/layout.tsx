import type { Metadata } from "next";
import { profile } from "../lib/profile";
import { socials } from "../lib/programs";
import "./globals.css";
import { Computer } from "../components/Computer";
export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: `${profile.name} - ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              url: profile.website,
              jobTitle: profile.title,
              description: profile.description,
              email: profile.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Goa",
                addressCountry: "IN",
              },
              sameAs: socials.slice(0, 3).map(([, url]) => url),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Computer>{children}</Computer>
      </body>
    </html>
  );
}
