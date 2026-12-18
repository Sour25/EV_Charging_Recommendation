
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  MapPin,
  ChartLine,
  Users,
  BrainCircuit,
  Target,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "EV Stations", href: "/stations", icon: MapPin },
  { name: "Demand Analytics", href: "/demand", icon: ChartLine },
  { name: "Population", href: "/population", icon: Users },
  { name: "ML Predictions", href: "/predictions", icon: BrainCircuit },
  { name: "Recommendations", href: "/recommendations", icon: Target },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col bg-[#101D32] text-white lg:flex">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-700 px-6">
        <div className="rounded-lg bg-teal-500 p-2">
          <Zap size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold">EV Insight</h1>
          <p className="text-xs text-slate-400">Cambodia</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-5 pt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  active
                    ? "bg-teal-500 text-white"
                    : "text-slate-300 hover:bg-slate-700"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-slate-700 p-5">
        <p className="text-xs text-slate-400">
          EV Charging Analytics
        </p>

        <p className="mt-1 text-sm font-medium">
          Cambodia Infrastructure
        </p>
      </div>
    </aside>
  );
}
