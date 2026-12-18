
import type { ElementType } from "react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  color: string;
  loading: boolean;
}

export default function StatCard({
  title,
  value,
  description,
  loading,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            {loading ? "..." : value}
          </h2>
        </div>

      </div>

      <p className="mt-4 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}
