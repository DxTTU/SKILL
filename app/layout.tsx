import React from "react";
import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";



export const metadata: Metadata = {
  title: "FemFlair",
  description: "A Website for KLfemflair 2026",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased font-sans`}
      >
        <Navbar />
          
          {children}
        
          <Toaster
            position="top-center"
            richColors
            toastOptions={{
              className: "font-sans !bg-white !border-gray-200 !shadow-xl !rounded-2xl !p-4",
              style: {
                background: 'white',
                color: '#1a1a1a',
                border: '1px solid #E5E7EB',
              },
            }}
          />

      </body>
    </html>
  );
}
