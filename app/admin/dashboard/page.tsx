import { Users, LayoutDashboard, TrendingUp, Activity } from "lucide-react";

const stats = [
  {
    label: "Total Users",
    value: "0",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Active Sessions",
    value: "0",
    icon: Activity,
    color: "bg-green-50 text-green-600",
  },
  {
    label: "Pages",
    value: "0",
    icon: LayoutDashboard,
    color: "bg-purple-50 text-purple-600",
  },
  {
    label: "Growth",
    value: "0%",
    icon: TrendingUp,
    color: "bg-orange-50 text-orange-600",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome back — manage your website content from here.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <div className={`rounded-xl p-2 ${color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-400">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { label: "Manage Users", href: "/admin/users", icon: Users },
            { label: "View Website", href: "/", icon: LayoutDashboard },
          ].map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:bg-slate-50"
            >
              <Icon className="h-4 w-4 text-slate-500" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
