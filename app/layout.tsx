import React from "react";
import { Metadata } from "next";
import { Plus_Jakarta_Sans, Mitr } from "next/font/google";
import { cn } from "@/lib/utils";
import { VideoDialogProvider } from "@/components/ui/VideoDialogContext";
import VideoDialog from "@/components/ui/VideoDialog";

import "@/styles.css";
import { TailwindIndicator } from "@/components/ui/breakpoint-indicator";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mitr = Mitr({
  subsets: ["latin", "thai"],
  variable: "--font-mitr",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Dr. Jun Clinic - ดร.จุน คลินิกเวชกรรม เชียงใหม่",
  description: "ดูแลผิวพรรณ เลเซอร์ และการปรับรูปหน้าระดับพรีเมียมในเชียงใหม่ โครงการ Star Avenue 5 หางดง",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(fontSans.variable, mitr.variable)}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <VideoDialogProvider>
          {children}
          <VideoDialog />
        </VideoDialogProvider>
        <TailwindIndicator />
      </body>
    </html>
  );
}

