import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, ArrowRight, Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { matches } from "@/lib/mock-data";

export const Route = createFileRoute("/matches")({
  head: () => ({ meta: [{ title: "Match Library — Scout" }] }),
  component: MatchesPage,
});

function MatchesPage() {
  return (
    <AppShell title="Match Library" subtitle="All analyzed matches">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">{matches.length} matches</p>
        <Link to="/upload"><Button className="gradient-accent text-white border-0"><Upload className="size-4 mr-2" />Upload match</Button></Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {matches.map((m) => (
          <Card key={m.id} className="p-5 shadow-card hover:shadow-glow transition-shadow group">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="secondary" className={m.status === "Analyzed" ? "bg-success/15 text-success border-0" : ""}>{m.status}</Badge>
              <div className={`size-9 rounded-lg flex items-center justify-center font-display font-bold text-sm ${m.result === "W" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                {m.result}
              </div>
            </div>
            <h3 className="font-display font-bold text-lg">vs {m.opponent}</h3>
            <p className="text-sm text-muted-foreground">{m.title}</p>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <Calendar className="size-3.5" />{m.date}
            </div>
            <div className="flex items-end justify-between mt-5 pt-4 border-t border-border">
              <div>
                <div className="text-xs text-muted-foreground">Final score</div>
                <div className="font-display font-bold text-2xl tabular-nums">{m.score}</div>
              </div>
              <Link to="/analysis/$id" params={{ id: m.id }}>
                <Button variant="ghost" size="sm" className="group-hover:text-accent">View analysis <ArrowRight className="size-4 ml-1" /></Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
