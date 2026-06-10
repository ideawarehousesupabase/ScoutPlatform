import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Upload, Loader2, FileVideo, CheckCircle2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/upload")({
  head: () => ({ meta: [{ title: "Upload Match — Scout" }] }),
  component: UploadPage,
});

type Stage = "idle" | "analyzing" | "done";

function UploadPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [team, setTeam] = useState("Thunder VC");
  const [opponent, setOpponent] = useState("");
  const [date, setDate] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStage("analyzing");
    setProgress(0);
    const steps = [
      "Ingesting footage…",
      "Detecting rallies…",
      "Tracking rotations…",
      "Scoring tactical patterns…",
      "Compiling report…",
    ];
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 700));
      setProgress(Math.round(((i + 1) / steps.length) * 100));
    }
    setStage("done");
    setTimeout(() => navigate({ to: "/analysis/$id", params: { id: "m-001" } }), 900);
  }

  return (
    <AppShell title="Upload Match" subtitle="Send footage to Scout for analysis">
      <div className="grid lg:grid-cols-3 gap-6 max-w-5xl">
        <Card className="lg:col-span-2 p-6 lg:p-8 shadow-card">
          {stage === "idle" && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="title">Match title</Label>
                <Input id="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Regional Quarterfinal" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="team">Your team</Label>
                  <Input id="team" required value={team} onChange={(e) => setTeam(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="opp">Opponent</Label>
                  <Input id="opp" required value={opponent} onChange={(e) => setOpponent(e.target.value)} placeholder="Coastal Spikes" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Match date</Label>
                <Input id="date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Match video (optional)</Label>
                <label className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-colors">
                  <FileVideo className="size-8 text-muted-foreground mb-2" />
                  {fileName ? (
                    <div className="text-sm font-medium">{fileName}</div>
                  ) : (
                    <>
                      <div className="text-sm font-medium">Drop your match video</div>
                      <div className="text-xs text-muted-foreground mt-1">MP4, MOV up to 5GB · or click to browse</div>
                    </>
                  )}
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                  />
                </label>
              </div>
              <Button type="submit" size="lg" className="w-full gradient-accent text-white border-0 shadow-glow">
                <Sparkles className="size-4 mr-2" /> Analyze Match
              </Button>
            </form>
          )}

          {stage === "analyzing" && (
            <div className="py-12 text-center">
              <div className="size-16 mx-auto rounded-full gradient-accent flex items-center justify-center shadow-glow mb-6">
                <Loader2 className="size-7 text-white animate-spin" />
              </div>
              <h2 className="font-display text-2xl font-bold">Analyzing Match…</h2>
              <p className="text-muted-foreground mt-2">Scout is breaking down rotations, rallies and tactics.</p>
              <div className="mt-8 max-w-md mx-auto">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full gradient-accent transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
                <div className="text-xs text-muted-foreground mt-2 tabular-nums">{progress}%</div>
              </div>
            </div>
          )}

          {stage === "done" && (
            <div className="py-12 text-center">
              <div className="size-16 mx-auto rounded-full bg-success/15 text-success flex items-center justify-center mb-6">
                <CheckCircle2 className="size-8" />
              </div>
              <h2 className="font-display text-2xl font-bold">Analysis Complete</h2>
              <p className="text-muted-foreground mt-2">Redirecting to your match report…</p>
            </div>
          )}
        </Card>

        <Card className="p-6 shadow-card h-fit">
          <h3 className="font-display font-bold mb-3 flex items-center gap-2"><Sparkles className="size-4 text-accent" /> What Scout analyzes</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {["Attack & serve success by zone","Rotation efficiency","Block timing & success","Defensive coverage","Tactical insights & drill plan"].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-success shrink-0 mt-0.5" /> {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 p-4 rounded-xl bg-muted/50 text-xs text-muted-foreground">
            Typical analysis time: <span className="font-medium text-foreground">3–5 minutes</span> per full match.
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
