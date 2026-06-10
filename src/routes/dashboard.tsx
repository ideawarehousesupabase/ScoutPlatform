import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, BarChart3, Dumbbell, TrendingUp, ArrowRight, Trophy, Activity } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dashboardStats, matches } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Scout" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const stats = [
    { label: "Matches Analyzed", value: dashboardStats.matchesAnalyzed, icon: BarChart3, change: "+2 this month", color: "text-chart-2" },
    { label: "Win Rate", value: `${dashboardStats.winRate}%`, icon: Trophy, change: "+8% vs last", color: "text-success" },
    { label: "Training Recommendations", value: dashboardStats.trainingRecommendations, icon: Dumbbell, change: "4 active", color: "text-accent" },
    { label: "Recent Uploads", value: dashboardStats.recentUploads, icon: Upload, change: "Last 7 days", color: "text-chart-5" },
  ];

  return (
    <AppShell title="Dashboard" subtitle="Performance overview for Thunder VC">
      {/* Hero */}
      <div className="gradient-court text-white rounded-2xl p-6 lg:p-8 mb-6 flex flex-col lg:flex-row lg:items-center gap-6 shadow-card">
        <div className="flex-1">
          <Badge className="bg-accent text-accent-foreground border-0 mb-3">Last analyzed · Today</Badge>
          <h2 className="font-display text-2xl lg:text-3xl font-bold">Welcome back, Coach.</h2>
          <p className="text-white/70 mt-2 max-w-xl">Your latest match against Coastal Spikes is ready. Three new tactical insights and a drill plan are waiting.</p>
        </div>
        <Link to="/analysis/$id" params={{ id: "m-001" }}>
          <Button size="lg" className="gradient-accent text-white border-0 shadow-glow">
            View latest analysis <ArrowRight className="size-4 ml-2" />
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 shadow-card border-border/60">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="font-display text-3xl font-bold mt-2">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <TrendingUp className="size-3" /> {s.change}
                </div>
              </div>
              <div className={`size-10 rounded-lg bg-muted flex items-center justify-center ${s.color}`}>
                <s.icon className="size-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent matches */}
        <Card className="lg:col-span-2 p-6 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold">Recent Matches</h3>
            <Link to="/matches" className="text-sm text-accent hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-border">
            {matches.slice(0, 4).map((m) => (
              <Link
                key={m.id}
                to="/analysis/$id"
                params={{ id: m.id }}
                className="flex items-center gap-4 py-4 hover:bg-muted/40 -mx-2 px-2 rounded-lg transition-colors"
              >
                <div className={`size-10 rounded-lg flex items-center justify-center font-display font-bold text-sm ${m.result === "W" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                  {m.result}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">Thunder VC vs {m.opponent}</div>
                  <div className="text-xs text-muted-foreground">{m.date} · {m.title}</div>
                </div>
                <div className="font-display font-bold text-lg tabular-nums">{m.score}</div>
                <ArrowRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </Card>

        {/* Quick actions */}
        <Card className="p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-4">Quick actions</h3>
          <div className="space-y-2">
            <Link to="/upload"><Button variant="outline" className="w-full justify-start h-auto py-3">
              <Upload className="size-4 mr-3 text-accent" />
              <div className="text-left">
                <div className="font-medium">Upload match</div>
                <div className="text-xs text-muted-foreground">Start a new analysis</div>
              </div>
            </Button></Link>
            <Link to="/matches"><Button variant="outline" className="w-full justify-start h-auto py-3">
              <BarChart3 className="size-4 mr-3 text-accent" />
              <div className="text-left">
                <div className="font-medium">View reports</div>
                <div className="text-xs text-muted-foreground">Browse match library</div>
              </div>
            </Button></Link>
            <Link to="/drills"><Button variant="outline" className="w-full justify-start h-auto py-3">
              <Dumbbell className="size-4 mr-3 text-accent" />
              <div className="text-left">
                <div className="font-medium">Training plans</div>
                <div className="text-xs text-muted-foreground">Drill recommendations</div>
              </div>
            </Button></Link>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-muted/50">
            <div className="flex items-center gap-2 text-sm font-medium mb-1">
              <Activity className="size-4 text-accent" /> Team momentum
            </div>
            <p className="text-xs text-muted-foreground">Win rate trending up over last 5 matches. Keep emphasizing Zone 4 attacks.</p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
