import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, Play, CheckCircle2, XCircle, Clock } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { videoMarkers, matches } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/video/$id")({
  head: () => ({ meta: [{ title: "Video Review — Scout" }] }),
  component: VideoPage,
});

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function VideoPage() {
  const { id } = useParams({ from: "/video/$id" });
  const match = matches.find((m) => m.id === id) ?? matches[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<number | null>(null);

  function jumpTo(time: number, idx: number) {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play().catch(() => {});
    }
    setActive(idx);
  }

  return (
    <AppShell title="Video Review" subtitle={`vs ${match.opponent} · highlight markers`}>
      <Link to="/analysis/$id" params={{ id: match.id }}><Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4 mr-2" />Back to analysis</Button></Link>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-3 shadow-card overflow-hidden">
          <video
            ref={videoRef}
            controls
            className="w-full rounded-lg bg-black aspect-video"
            poster="https://images.unsplash.com/photo-1592656094267-764a45160876?w=1200&q=80"
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          </video>
          <div className="p-3">
            <div className="text-sm text-muted-foreground">Click a marker on the right to jump to that moment.</div>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-display font-bold mb-1 flex items-center gap-2"><Clock className="size-4 text-accent" /> Timeline markers</h3>
          <p className="text-xs text-muted-foreground mb-4">AI-generated highlights</p>
          <div className="space-y-2">
            {videoMarkers.map((m, idx) => {
              const Icon = m.type === "positive" ? CheckCircle2 : m.type === "negative" ? XCircle : Play;
              const color = m.type === "positive" ? "text-success" : m.type === "negative" ? "text-destructive" : "text-muted-foreground";
              return (
                <button
                  key={idx}
                  onClick={() => jumpTo(m.time, idx)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-colors flex items-center gap-3",
                    active === idx ? "border-accent bg-accent/5" : "border-border hover:bg-muted/50",
                  )}
                >
                  <Icon className={cn("size-4 shrink-0", color)} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{m.label}</div>
                  </div>
                  <div className="font-display font-bold text-sm tabular-nums text-muted-foreground">{fmt(m.time)}</div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
