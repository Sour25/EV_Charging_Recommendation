
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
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
