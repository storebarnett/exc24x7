import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Shield, Ticket, Download, BarChart3, ChevronRight, CheckCircle, Clock, AlertCircle, LogOut, Menu, X, Mail } from "lucide-react";
import { monogramLogo } from "@/lib/logos";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetAdminStats,
  useListAdminTickets,
  useUpdateAdminTicket,
  useListAdminContacts,
  useListAdminDownloads,
  getListAdminTicketsQueryKey,
  getGetAdminStatsQueryKey,
} from "@workspace/api-client-react";
import { useAuth } from "@/context/auth";
import { useQueryClient } from "@tanstack/react-query";

type AdminView = "dashboard" | "tickets" | "contacts" | "downloads";

function StatusBadge({ status }: { status: string }) {
  if (status === "open") return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs"><Clock className="w-3 h-3 mr-1" />Open</Badge>;
  if (status === "in_progress") return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 text-xs"><AlertCircle className="w-3 h-3 mr-1" />In Progress</Badge>;
  return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs"><CheckCircle className="w-3 h-3 mr-1" />Resolved</Badge>;
}

function Dashboard() {
  const { data: stats } = useGetAdminStats();
  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-6">Dashboard Overview</h2>
      {stats ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-blue-600 bg-blue-50" },
              { label: "Open Tickets", value: stats.openTickets, icon: Ticket, color: "text-amber-600 bg-amber-50" },
              { label: "Contact Messages", value: stats.totalContacts, icon: Mail, color: "text-purple-600 bg-purple-50" },
              { label: "Total Downloads", value: stats.totalDownloads, icon: Download, color: "text-green-600 bg-green-50" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="bg-white border border-border rounded-xl p-5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>

          {stats.popularTools.length > 0 && (
            <div className="bg-white border border-border rounded-xl p-5 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Top Downloaded Tools</h3>
              <div className="space-y-2">
                {stats.popularTools.map(tool => (
                  <div key={tool.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <span className="text-sm font-medium text-foreground">{tool.name}</span>
                      <span className="ml-2 text-xs text-muted-foreground capitalize">({tool.platform})</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{tool.downloadCount} downloads</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />)}
        </div>
      )}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
        <h3 className="font-semibold text-blue-800 mb-2">Quick Notes</h3>
        <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
          <li>Review and respond to open tickets in the Tickets tab</li>
          <li>Contact form submissions appear in the Contacts tab</li>
          <li>Manage software tools in the Downloads tab</li>
          <li>Admin login: admin@excellence24x7.com / Admin@Excellence2024!</li>
        </ul>
      </div>
    </div>
  );
}

function TicketsPanel() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [notes, setNotes] = useState<Record<number, string>>({});

  const { data: tickets, isLoading } = useListAdminTickets({ query: { queryKey: getListAdminTicketsQueryKey() } });
  const updateTicket = useUpdateAdminTicket();

  const filtered = filter === "all" ? tickets : tickets?.filter(t => t.status === filter);

  const handleUpdate = (id: number, status: string) => {
    updateTicket.mutate(
      { id, data: { status: status as "open" | "in_progress" | "resolved", adminNotes: notes[id] } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListAdminTicketsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
          setExpanded(null);
        }
      }
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-foreground">Support Tickets</h2>
        <div className="flex flex-wrap gap-2">
          {["all", "open", "in_progress", "resolved"].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${filter === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}
            >
              {s === "in_progress" ? "In Progress" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-16 bg-muted animate-pulse rounded-xl" />)}</div>
      ) : filtered && filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((ticket) => (
            <div key={ticket.id} className="border border-border rounded-xl overflow-hidden">
              <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => setExpanded(expanded === ticket.id ? null : ticket.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-medium text-sm text-foreground truncate">{ticket.subject}</span>
                    <StatusBadge status={ticket.status} />
                    <Badge variant="outline" className="text-xs capitalize">{ticket.priority}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    #{ticket.id} · {ticket.category} · {(ticket as any).userName || `User #${ticket.userId}`} · {new Date(ticket.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ml-3 shrink-0 ${expanded === ticket.id ? "rotate-90" : ""}`} />
              </div>

              {expanded === ticket.id && (
                <div className="border-t border-border p-4 bg-muted/20">
                  <p className="text-sm text-foreground mb-4 leading-relaxed">{ticket.description}</p>
                  {ticket.adminNotes && (
                    <div className="p-3 bg-blue-50 rounded-lg mb-4">
                      <p className="text-xs font-medium text-blue-700 mb-1">Previous Notes:</p>
                      <p className="text-sm text-blue-800">{ticket.adminNotes}</p>
                    </div>
                  )}
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Add response/notes for the customer..."
                      rows={3}
                      value={notes[ticket.id] ?? ticket.adminNotes ?? ""}
                      onChange={(e) => setNotes(prev => ({ ...prev, [ticket.id]: e.target.value }))}
                      className="text-sm"
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleUpdate(ticket.id, "in_progress")} disabled={updateTicket.isPending}>
                        Mark In Progress
                      </Button>
                      <Button size="sm" className="bg-green-600 text-white hover:bg-green-700" onClick={() => handleUpdate(ticket.id, "resolved")} disabled={updateTicket.isPending}>
                        Mark Resolved
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleUpdate(ticket.id, "open")} disabled={updateTicket.isPending}>
                        Reopen
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-border rounded-xl text-muted-foreground">
          <Ticket className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No tickets found{filter !== "all" ? ` with status "${filter}"` : ""}.</p>
        </div>
      )}
    </div>
  );
}

function ContactsPanel() {
  const { data: contacts, isLoading } = useListAdminContacts();
  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-6">Contact Form Submissions</h2>
      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-20 bg-muted animate-pulse rounded-xl" />)}</div>
      ) : contacts && contacts.length > 0 ? (
        <div className="space-y-3">
          {contacts.map((contact) => (
            <div key={contact.id} className="border border-border rounded-xl p-4">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <span className="font-medium text-sm text-foreground">{contact.name}</span>
                  <span className="text-sm text-muted-foreground ml-2">— {contact.email}</span>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{new Date(contact.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm font-medium text-foreground mb-1">{contact.subject}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{contact.message}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-border rounded-xl text-muted-foreground">
          <Mail className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No contact submissions yet.</p>
        </div>
      )}
    </div>
  );
}

function DownloadsPanel() {
  const { data: tools, isLoading } = useListAdminDownloads();
  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-6">Software Tools</h2>
      {isLoading ? (
        <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 bg-muted animate-pulse rounded-lg" />)}</div>
      ) : tools && tools.length > 0 ? (
        <div className="border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Platform</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Category</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Version</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Downloads</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Featured</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tools.map((tool) => (
                  <tr key={tool.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{tool.name}</td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">{tool.platform}</td>
                    <td className="px-4 py-3 text-muted-foreground">{tool.category}</td>
                    <td className="px-4 py-3 text-muted-foreground">v{tool.version}</td>
                    <td className="px-4 py-3 text-muted-foreground">{tool.downloadCount}</td>
                    <td className="px-4 py-3">
                      {tool.featured ? (
                        <Badge className="bg-secondary text-white text-xs">Featured</Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-border rounded-xl text-muted-foreground">
          <Download className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No software tools found.</p>
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const [, navigate] = useLocation();
  const { user, isLoading: authLoading, logout } = useAuth();
  const [activeView, setActiveView] = useState<AdminView>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <Shield className="w-16 h-16 text-primary/20 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-foreground mb-4">Access Restricted</h1>
          <p className="text-muted-foreground mb-8">You don't have permission to access the admin panel.</p>
          <Link href="/"><Button className="bg-primary text-primary-foreground">Go to Homepage</Button></Link>
        </div>
      </div>
    );
  }

  const navItems: { view: AdminView; label: string; icon: React.ElementType }[] = [
    { view: "dashboard", label: "Dashboard", icon: BarChart3 },
    { view: "tickets", label: "Support Tickets", icon: Ticket },
    { view: "contacts", label: "Contact Messages", icon: Mail },
    { view: "downloads", label: "Software Tools", icon: Download },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-border flex flex-col transition-transform lg:translate-x-0 lg:static lg:inset-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-5 border-b border-border flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img
              src={monogramLogo}
              alt="Excellence24x7"
              className="h-8 w-8 object-contain"
              loading="eager"
            />
            <span className="text-sm font-semibold text-foreground">Admin<span className="text-secondary"> Panel</span></span>
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
        </div>
        <div className="p-3 flex-1">
          <div className="mb-3 px-3 py-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Admin Panel</p>
          </div>
          {navItems.map(({ view, label, icon: Icon }) => (
            <button
              key={view}
              onClick={() => { setActiveView(view); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-1 ${activeView === view ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-border">
          <div className="px-3 py-2 mb-2">
            <p className="text-xs font-medium text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-border px-6 py-4 flex items-center gap-4">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5 text-muted-foreground" />
          </button>
          <div>
            <h1 className="text-sm font-semibold text-foreground">
              {navItems.find(i => i.view === activeView)?.label}
            </h1>
            <p className="text-xs text-muted-foreground">Excellence24x7 Administration</p>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          {activeView === "dashboard" && <Dashboard />}
          {activeView === "tickets" && <TicketsPanel />}
          {activeView === "contacts" && <ContactsPanel />}
          {activeView === "downloads" && <DownloadsPanel />}
        </main>
      </div>
    </div>
  );
}
