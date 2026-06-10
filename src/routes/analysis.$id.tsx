import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, PlayCircle, FileText, Dumbbell, TrendingUp, Sparkles, Target } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { matches, analysis } from "@/lib/mock-data";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/analysis/$id")({
  head: () => ({ meta: [{ title: "Match Analysis — Scout" }] }),
  component: AnalysisPage,
});

function MetricRing({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Card className="p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="font-display text-3xl font-bold mt-2 tabular-nums">{value}%</div>
        </div>
        <div className="size-20">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ v: value, fill: color }]} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="v" cornerRadius={20} background={{ fill: "var(--muted)" }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}

function AnalysisPage() {
  const { id } = useParams({ from: "/analysis/$id" });
  const match = matches.find((m) => m.id === id) ?? matches[0];

  return (
    <AppShell title={`vs ${match.opponent}`} subtitle={`${match.title} · ${match.date}`}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <Link to="/matches"><Button variant="ghost" size="sm"><ArrowLeft className="size-4 mr-2" />Back to library</Button></Link>
        <div className="flex gap-2">
          <Link to="/video/$id" params={{ id: match.id }}><Button variant="outline"><PlayCircle className="size-4 mr-2" />Video review</Button></Link>
          <Link to="/report/$id" params={{ id: match.id }}><Button variant="outline"><FileText className="size-4 mr-2" />Tactical report</Button></Link>
          <Link to="/drills"><Button className="gradient-accent text-white border-0"><Dumbbell className="size-4 mr-2" />Drill plan</Button></Link>
        </div>
      </div>

      {/* Score header */}
      <Card className="p-6 mb-6 shadow-card gradient-court text-white border-0">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <Badge className="bg-white/15 text-white border-0 mb-2">Final · {match.result === "W" ? "Win" : "Loss"}</Badge>
            <div className="font-display text-2xl font-bold">Thunder VC <span className="text-accent">{match.score.split("-")[0]}</span> — <span className="text-white/70">{match.score.split("-")[1]}</span> {match.opponent}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/60 uppercase tracking-wider">Analysis confidence</div>
            <div className="font-display text-2xl font-bold">94%</div>
          </div>
        </div>
      </Card>

      {/* Metrics */}
      <h2 className="font-display font-bold text-lg mb-3">Match overview</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricRing label="Attack success" value={analysis.metrics.attack} color="var(--chart-1)" />
        <MetricRing label="Serve success" value={analysis.metrics.serve} color="var(--chart-2)" />
        <MetricRing label="Block success" value={analysis.metrics.block} color="var(--chart-5)" />
        <MetricRing label="Defensive efficiency" value={analysis.metrics.defense} color="var(--chart-3)" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 shadow-card">
          <h3 className="font-display font-bold mb-1">Attack success by zone</h3>
          <p className="text-xs text-muted-foreground mb-4">Conversion rate per attacking position</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.zoneAttacks}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="zone" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="success" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-display font-bold mb-1">Rotation efficiency</h3>
          <p className="text-xs text-muted-foreground mb-4">Points won per rotation</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.rotationPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="rotation" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="efficiency" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 shadow-card">
          <h3 className="font-display font-bold mb-1 flex items-center gap-2"><Target className="size-4 text-accent" />Tactical insights</h3>
          <p className="text-xs text-muted-foreground mb-4">Patterns Scout detected across the match</p>
          <div className="space-y-3">
            {analysis.insights.map((i, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="size-6 rounded-md gradient-accent text-white text-xs font-bold flex items-center justify-center shrink-0">{idx + 1}</div>
                <p className="text-sm">{i}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 shadow-card gradient-court text-white border-0">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="size-4 text-accent" />
            <span className="text-xs uppercase tracking-wider text-white/70">AI Summary</span>
          </div>
          <h3 className="font-display font-bold mb-3">Coach&rsquo;s briefing</h3>
          <p className="text-sm text-white/85 leading-relaxed">{analysis.summary}</p>
          <Link to="/report/$id" params={{ id: match.id }}>
            <Button variant="secondary" className="mt-5 w-full bg-white/10 hover:bg-white/20 text-white border-0">
              <TrendingUp className="size-4 mr-2" /> Full tactical report
            </Button>
          </Link>
        </Card>
      </div>
    </AppShell>
  );
}
