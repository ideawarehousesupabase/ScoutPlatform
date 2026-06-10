import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, AlertTriangle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { players } from "@/lib/mock-data";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/players/$id")({
  head: () => ({ meta: [{ title: "Player Profile — Scout" }] }),
  component: PlayerDetail,
});

function PlayerDetail() {
  const { id } = useParams({ from: "/players/$id" });
  const player = players.find((p) => p.id === id) ?? players[0];

  const radarData = [
    { skill: "Attack", value: player.attack },
    { skill: "Serve", value: player.serve },
    { skill: "Defense", value: player.defense },
    { skill: "Receive", value: Math.round((player.defense + player.serve) / 2) },
    { skill: "Block", value: Math.round((player.attack + player.defense) / 2) },
  ];

  return (
    <AppShell title={player.name} subtitle={`${player.position} · #${player.number}`}>
      <Link to="/players"><Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4 mr-2" />All players</Button></Link>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 shadow-card gradient-court text-white border-0">
          <div className="size-20 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center font-display font-bold text-3xl mb-4">
            #{player.number}
          </div>
          <h2 className="font-display text-2xl font-bold">{player.name}</h2>
          <Badge className="bg-white/15 text-white border-0 mt-2">{player.position}</Badge>
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/15">
            <div><div className="text-xs text-white/60">Attack</div><div className="font-display font-bold text-xl tabular-nums">{player.attack}%</div></div>
            <div><div className="text-xs text-white/60">Serve</div><div className="font-display font-bold text-xl tabular-nums">{player.serve}%</div></div>
            <div><div className="text-xs text-white/60">Defense</div><div className="font-display font-bold text-xl tabular-nums">{player.defense}%</div></div>
          </div>
        </Card>

        <Card className="lg:col-span-2 p-6 shadow-card">
          <h3 className="font-display font-bold mb-1">Skill profile</h3>
          <p className="text-xs text-muted-foreground mb-4">Aggregate across recent matches</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                <Radar dataKey="value" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <Card className="p-6 shadow-card">
          <div className="flex items-center gap-2 mb-3 text-success"><TrendingUp className="size-5" /><h3 className="font-display font-bold text-lg">Strengths</h3></div>
          <ul className="space-y-2">
            {player.strengths.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm"><span className="mt-1.5 size-1.5 rounded-full bg-success shrink-0" />{s}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-6 shadow-card">
          <div className="flex items-center gap-2 mb-3 text-accent"><AlertTriangle className="size-5" /><h3 className="font-display font-bold text-lg">Areas for improvement</h3></div>
          <ul className="space-y-2">
            {player.improvements.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm"><span className="mt-1.5 size-1.5 rounded-full bg-accent shrink-0" />{s}</li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
