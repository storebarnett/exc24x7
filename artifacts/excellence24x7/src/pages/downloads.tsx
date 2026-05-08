import { useState } from "react";
import { Download, Search, X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useListDownloads, useRequestDownload, getListDownloadsQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const platforms = ["all", "windows", "macos", "linux", "android", "ios"];
const platformLabels: Record<string, string> = { all: "All Platforms", windows: "Windows", macos: "macOS", linux: "Linux", android: "Android", ios: "iOS" };

interface SoftwareTool {
  id: number;
  name: string;
  description: string;
  platform: string;
  category: string;
  version: string;
  fileSize: string;
  downloadUrl?: string | null;
  externalUrl?: string | null;
  useExternalUrl: boolean;
  featured: boolean;
  downloadCount: number;
  iconUrl?: string | null;
}

export default function Downloads() {
  const [platform, setPlatform] = useState("all");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedTool, setSelectedTool] = useState<SoftwareTool | null>(null);
  const [email, setEmail] = useState("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [emailError, setEmailError] = useState("");

  const params: { platform?: string; search?: string } = {};
  if (platform !== "all") params.platform = platform;
  if (search) params.search = search;

  const { data: tools, isLoading } = useListDownloads(Object.keys(params).length ? params : undefined, {
    query: { queryKey: getListDownloadsQueryKey(Object.keys(params).length ? params : undefined) }
  });
  const requestDownload = useRequestDownload();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  const openDownloadModal = (tool: SoftwareTool) => {
    setSelectedTool(tool);
    setEmail("");
    setDownloadSuccess(false);
    setEmailError("");
  };

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }
    if (!selectedTool) return;

    requestDownload.mutate({ id: selectedTool.id, data: { email } }, {
      onSuccess: (data) => {
        setDownloadSuccess(true);
        if (data.useExternalUrl && data.externalUrl) {
          window.open(data.externalUrl, "_blank");
        } else if (!data.useExternalUrl && data.downloadUrl) {
          window.open(data.downloadUrl, "_blank");
        }
      },
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-16 bg-gradient-to-br from-primary via-primary/90 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Download Center</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Professional security, optimization, and repair tools — free to download with a quick email registration.
          </p>
          <form onSubmit={handleSearch} className="mt-8 flex gap-3 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
              <Input
                placeholder="Search tools..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/15"
                data-testid="input-search-tools"
              />
            </div>
            <Button type="submit" className="bg-secondary text-white hover:bg-secondary/90" data-testid="button-search-tools">
              Search
            </Button>
            {search && (
              <Button type="button" variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => { setSearch(""); setSearchInput(""); }}>
                <X className="w-4 h-4" />
              </Button>
            )}
          </form>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-10">
          {platforms.map(p => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                platform === p
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-white text-foreground border-border hover:border-primary/40 hover:text-primary"
              }`}
              data-testid={`button-platform-${p}`}
            >
              {platformLabels[p]}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-52 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : tools && tools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {tools.map((tool) => (
              <div key={tool.id} className="bg-white border border-border rounded-xl p-5 hover:shadow-lg transition-all hover:border-primary/20 group" data-testid={`card-tool-${tool.id}`}>
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="outline" className="text-xs capitalize border-primary/20 text-primary">
                    {tool.platform}
                  </Badge>
                  {tool.featured && (
                    <Badge className="text-xs bg-secondary text-white">Featured</Badge>
                  )}
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{tool.name}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-3 leading-relaxed">{tool.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span>v{tool.version}</span>
                  <span>{tool.fileSize}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span className="bg-muted px-2 py-0.5 rounded-full">{tool.category}</span>
                  <span>{tool.downloadCount} downloads</span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => openDownloadModal(tool)}
                  data-testid={`button-download-${tool.id}`}
                >
                  <Download className="w-3 h-3 mr-1.5" /> Download
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground" data-testid="text-no-tools">
            <Download className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No tools found</p>
            <p className="text-sm mt-2">Try a different platform filter or search term.</p>
          </div>
        )}
      </section>

      <Dialog open={!!selectedTool} onOpenChange={(open) => !open && setSelectedTool(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Download {selectedTool?.name}</DialogTitle>
            <DialogDescription>
              Enter your email to receive download access. No account required.
            </DialogDescription>
          </DialogHeader>

          {downloadSuccess ? (
            <div className="text-center py-6" data-testid="text-download-success">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="font-medium text-foreground mb-2">Download Started!</p>
              <p className="text-sm text-muted-foreground">Your download should begin automatically. If it doesn't, click the button below.</p>
              <Button className="mt-4 bg-primary text-primary-foreground" onClick={() => setSelectedTool(null)}>
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleDownloadSubmit} className="space-y-4 pt-2">
              <div>
                <Label htmlFor="download-email">Email Address</Label>
                <Input
                  id="download-email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                  className="mt-1"
                  data-testid="input-download-email"
                />
                {emailError && <p className="text-xs text-destructive mt-1">{emailError}</p>}
                <p className="text-xs text-muted-foreground mt-2">We'll only use this to send you important updates about this tool.</p>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={requestDownload.isPending} data-testid="button-confirm-download">
                {requestDownload.isPending ? "Processing..." : "Download Now"}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
