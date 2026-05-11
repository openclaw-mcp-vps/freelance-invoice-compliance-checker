import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Compliance Checker – Ensure Invoices Meet International Tax Requirements",
  description: "Validate invoice format, required fields, and tax calculations for different countries. Get detailed compliance reports with actionable fixes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ebc183f2-ae15-49a1-84a9-72ddf8a74e53"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
