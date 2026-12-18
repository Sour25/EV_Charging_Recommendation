
import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import DashboardLayout from "../components/layout/DashboardLayout";

export const metadata: Metadata = {
  title: "EV Insight | Cambodia",
  description: "Cambodia EV Charging Recommendation System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </body>
    </html>
  );
}
