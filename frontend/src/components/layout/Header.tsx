
import {
  Menu,
  Search,
  Bell,
} from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      <div className="flex items-center gap-3">
        <button
          className="text-slate-600 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

      </div>

      <div className="flex items-center gap-4">
        <button aria-label="Search" className="text-slate-500">
          <Search size={20} />
        </button>

        <button aria-label="Notifications" className="text-slate-500">
          <Bell size={20} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-700">
          EV
        </div>
      </div>
    </header>
  );
}
