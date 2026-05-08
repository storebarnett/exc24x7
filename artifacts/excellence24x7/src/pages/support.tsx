import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Ticket, ChevronRight, Clock, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useListTickets, useCreateTicket, useGetTicket, getListTicketsQueryKey } from "@workspace/api-client-react";
import { useAuth } from "@/context/auth";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const CATEGORIES = ["Malware/Virus Removal", "OS Repair", "Device Optimization", "Remote Tech Support", "Business IT Support", "Privacy & Security", "Parental Controls", "General Inquiry"];

const schema = z.object({
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  description: z.string().min(20, "Please provide more detail (at least 20 characters)"),
  category: z.string().min(1, "Please select a category"),
  priority: z.enum(["low", "medium", "high"]),
});
type FormData = z.infer<typeof schema>;

function StatusBadge({ status }: { status: string }) {
  if (status === "open") return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100"><Clock className="w-3 h-3 mr-1" />Open</Badge>;
  if (status === "in_progress") return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100"><AlertCircle className="w-3 h-3 mr-1" />In Progress</Badge>;
  return <Badge className="bg-green-100 text-green-700 hover:bg-green-100"><CheckCircle className="w-3 h-3 mr-1" />Resolved</Badge>;
}

function PriorityBadge({ priority }: { priority: string }) {
  const cls = priority === "high" ? "bg-red-100 text-red-600" : priority === "medium" ? "bg-amber-100 text-amber-600" : "bg-gray-100 text-gray-600";
  return <Badge className={`${cls} capitalize hover:${cls}`}>{priority}</Badge>;
}

function TicketDetail({ id, onBack }: { id: number; onBack: () => void }) {
  const { data: ticket, isLoading } = useGetTicket(id);

  if (isLoading) return <div className="animate-pulse h-32 bg-muted rounded-lg" />;
  if (!ticket) return <div className="text-center py-10 text-muted-foreground">Ticket not found.</div>;

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors" data-testid="button-back-tickets">
        <ArrowLeft className="w-4 h-4" /> Back to tickets
      </button>
      <div className="border border-border rounded-xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground mb-1">{ticket.subject}</h2>
            <span className="text-sm text-muted-foreground">{ticket.category} · Ticket #{ticket.id}</span>
          </div>
          <div className="flex gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>
        <div className="prose prose-sm max-w-none text-muted-foreground mb-6">
          <p>{ticket.description}</p>
        </div>
        {ticket.adminNotes && (
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <p className="text-xs font-medium text-blue-700 mb-1">Response from Support</p>
            <p className="text-sm text-blue-800">{ticket.adminNotes}</p>
          </div>
        )}
        <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
          Opened: {new Date(ticket.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · 
          Last updated: {new Date(ticket.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>
    </div>
  );
}

export default function Support() {
  const [, navigate] = useLocation();
  const { user, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const [view, setView] = useState<"list" | "create" | "detail">("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data: tickets, isLoading } = useListTickets({ query: { enabled: !!user, queryKey: getListTicketsQueryKey() } });
  const createTicket = useCreateTicket();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { subject: "", description: "", category: "", priority: "medium" },
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-40 pb-20 max-w-md mx-auto px-4 text-center">
          <Ticket className="w-16 h-16 text-primary/30 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-foreground mb-4">Sign In to Access Support</h1>
          <p className="text-muted-foreground mb-8">Create an account or sign in to open and track support tickets.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/login"><Button className="bg-primary text-primary-foreground" data-testid="button-signin-support">Sign In</Button></Link>
            <Link href="/register"><Button variant="outline" data-testid="button-register-support">Create Account</Button></Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const onSubmit = (data: FormData) => {
    createTicket.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListTicketsQueryKey() });
        form.reset();
        setView("list");
      },
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Support Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {user.name.split(" ")[0]}</p>
          </div>
          {view === "list" && (
            <Button className="bg-primary text-primary-foreground" onClick={() => setView("create")} data-testid="button-create-ticket">
              <Plus className="w-4 h-4 mr-2" /> New Ticket
            </Button>
          )}
        </div>

        {view === "detail" && selectedId && (
          <TicketDetail id={selectedId} onBack={() => { setSelectedId(null); setView("list"); }} />
        )}

        {view === "create" && (
          <div>
            <button onClick={() => setView("list")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors" data-testid="button-back-from-create">
              <ArrowLeft className="w-4 h-4" /> Back to tickets
            </button>
            <div className="border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Open a New Support Ticket</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField control={form.control} name="subject" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl><Input placeholder="Brief description of your issue" data-testid="input-ticket-subject" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField control={form.control} name="category" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-ticket-category"><SelectValue placeholder="Select category" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="priority" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-ticket-priority"><SelectValue /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Describe Your Issue</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Provide as much detail as possible — device type, operating system, what you've already tried, and when the issue started..." rows={6} data-testid="input-ticket-description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground" disabled={createTicket.isPending} data-testid="button-submit-ticket">
                    {createTicket.isPending ? "Submitting..." : "Submit Ticket"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        )}

        {view === "list" && (
          <div>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-20 bg-muted animate-pulse rounded-xl" />)}
              </div>
            ) : tickets && tickets.length > 0 ? (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group"
                    onClick={() => { setSelectedId(ticket.id); setView("detail"); }}
                    data-testid={`card-ticket-${ticket.id}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">{ticket.subject}</h3>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">{ticket.category}</span>
                          <span className="text-xs text-muted-foreground">·</span>
                          <span className="text-xs text-muted-foreground">#{ticket.id}</span>
                          <span className="text-xs text-muted-foreground">·</span>
                          <span className="text-xs text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <StatusBadge status={ticket.status} />
                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border border-dashed border-border rounded-xl" data-testid="text-no-tickets">
                <Ticket className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">No support tickets yet</h3>
                <p className="text-sm text-muted-foreground mb-6">Having a tech issue? Open your first support ticket and we'll get it resolved.</p>
                <Button className="bg-primary text-primary-foreground" onClick={() => setView("create")} data-testid="button-create-first-ticket">
                  <Plus className="w-4 h-4 mr-2" /> Open a Ticket
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
