import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubSphere — Subscription OS | See where your money goes",
  description: "SubSphere is the ultimate Subscription OS. Track 3D Money Flow, manage active plans and upcoming renewals, and leverage AI Intelligence to optimize SaaS spend.",
  keywords: ["SubSphere", "Subscription OS", "3D Money Flow", "subscription tracker", "SaaS management", "AI financial assistant", "renewal alerts"],
  authors: [{ name: "SubSphere Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-black text-slate-100 min-h-screen max-w-full overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
