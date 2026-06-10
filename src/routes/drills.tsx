import { createFileRoute } from "@tanstack/react-router";
import { Clock, Users, Target, Link2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { drills } from "@/lib/mock-data";

export const Route = createFileRoute("/drills")({
  head: () => ({ meta: [{ title: "Drill Recommendations — Scout" }] }),
  component: DrillsPage,
});

function DrillsPage() {
  return (
    <AppShell title="Drill Recommendations" subtitle="Training actions generated from match weaknesses">
      <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
        Scout converts each detected weakness into a concrete drill. Run these in your next training block to address tactical gaps.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {drills.map((d) => (
          <Card key={d.id} className="p-6 shadow-card hover:shadow-glow transition-shadow">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-display font-bold text-lg">{d.name}</h3>
              <Badge className="bg-accent/15 text-accent border-0 whitespace-nowrap">{d.focus}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{d.description}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="size-4 text-muted-foreground" />
                <span><span className="text-muted-foreground">Duration:</span> <span className="font-medium">{d.duration}</span></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="size-4 text-muted-foreground" />
                <span><span className="text-muted-foreground">Players:</span> <span className="font-medium">{d.players}</span></span>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1">
                <Link2 className="size-3" /> Targets weakness
              </div>
              <div className="text-sm font-medium flex items-start gap-2">
                <Target className="size-4 text-accent shrink-0 mt-0.5" />
                {d.linkedWeakness}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
