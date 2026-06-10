import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { players } from "@/lib/mock-data";

export const Route = createFileRoute("/players/")({
  head: () => ({ meta: [{ title: "Players — Scout" }] }),
  component: PlayersPage,
});

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium tabular-nums">{value}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}

function PlayersPage() {
  return (
    <AppShell title="Player Profiles" subtitle="Roster performance overview">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {players.map((p) => (
          <Link key={p.id} to="/players/$id" params={{ id: p.id }}>
            <Card className="p-5 shadow-card hover:shadow-glow transition-shadow h-full group">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-12 rounded-xl gradient-court text-white flex items-center justify-center font-display font-bold">
                  #{p.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-bold truncate">{p.name}</div>
                  <Badge variant="secondary" className="mt-0.5 text-xs">{p.position}</Badge>
                </div>
                <ArrowRight className="size-4 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <div className="space-y-2.5">
                <Bar label="Attack" value={p.attack} color="var(--chart-1)" />
                <Bar label="Serve" value={p.serve} color="var(--chart-2)" />
                <Bar label="Defense" value={p.defense} color="var(--chart-3)" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
