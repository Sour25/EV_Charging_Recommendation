
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="min-h-screen lg:ml-64">
        <Header />

        <div className="space-y-7 p-5 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
