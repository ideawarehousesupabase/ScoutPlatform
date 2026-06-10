import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, AlertTriangle, Target, Download, Dumbbell } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { report, matches } from "@/lib/mock-data";

export const Route = createFileRoute("/report/$id")({
  head: () => ({ meta: [{ title: "Tactical Report — Scout" }] }),
  component: ReportPage,
});

function Section({ title, icon: Icon, items, tone }: { title: string; icon: typeof TrendingUp; items: string[]; tone: "success" | "destructive" | "accent" }) {
  const toneMap = {
    success: "bg-success/10 text-success border-success/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
    accent: "bg-accent/10 text-accent border-accent/20",
  };
  return (
    <Card className="p-6 shadow-card">
      <div className={`size-10 rounded-lg border flex items-center justify-center mb-4 ${toneMap[tone]}`}>
        <Icon className="size-5" />
      </div>
      <h3 className="font-display font-bold text-lg mb-3">{title}</h3>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm flex items-start gap-2">
            <span className={`mt-1.5 size-1.5 rounded-full shrink-0 ${tone === "success" ? "bg-success" : tone === "destructive" ? "bg-destructive" : "bg-accent"}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ReportPage() {
  const { id } = useParams({ from: "/report/$id" });
  const match = matches.find((m) => m.id === id) ?? matches[0];

  return (
    <AppShell title="Tactical Report" subtitle={`vs ${match.opponent} · ${match.date}`}>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <Link to="/analysis/$id" params={{ id: match.id }}><Button variant="ghost" size="sm"><ArrowLeft className="size-4 mr-2" />Back to analysis</Button></Link>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="size-4 mr-2" />Export PDF</Button>
          <Link to="/drills"><Button className="gradient-accent text-white border-0"><Dumbbell className="size-4 mr-2" />View drill plan</Button></Link>
        </div>
      </div>

      <Card className="p-8 mb-6 shadow-card gradient-court text-white border-0">
        <div className="text-xs uppercase tracking-wider text-white/60 mb-2">Coach&rsquo;s briefing</div>
        <h2 className="font-display text-2xl lg:text-3xl font-bold mb-3">Match conclusions & action plan</h2>
        <p className="text-white/80 max-w-3xl">
          A structured breakdown of what worked, what didn&rsquo;t, and where to focus the next training block.
          Each recommendation links to a Scout-generated drill targeting that specific weakness.
        </p>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <Section title="Strengths" icon={TrendingUp} items={report.strengths} tone="success" />
        <Section title="Weaknesses" icon={AlertTriangle} items={report.weaknesses} tone="destructive" />
        <Section title="Recommendations" icon={Target} items={report.recommendations} tone="accent" />
      </div>
    </AppShell>
  );
}
