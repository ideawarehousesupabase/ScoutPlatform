import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { A as AppShell, C as Card } from "./card-DMhOOo5k.mjs";
import { B as Button } from "./button-DjOZMqFS.mjs";
import { L as Label, I as Input } from "./label-BJaHSwYl.mjs";
import "../_libs/firebase__firestore.mjs";
import "../_libs/firebase.mjs";
import { F as FilePlay, S as Sparkles, L as LoaderCircle, C as CircleCheck } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "async_hooks";
import "stream";
import "util";
import "crypto";
import "../_libs/isbot.mjs";
import "./auth-a1d72Hgx.mjs";
import "../_libs/firebase__app.mjs";
import "../_libs/firebase__component.mjs";
import "../_libs/firebase__util.mjs";
import "../_libs/firebase__logger.mjs";
import "../_libs/idb.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/firebase__webchannel-wrapper.mjs";
import "../_libs/@grpc/grpc-js.mjs";
import "process";
import "tls";
import "fs";
import "os";
import "net";
import "events";
import "http2";
import "http";
import "url";
import "dns";
import "zlib";
import "../_libs/@grpc/proto-loader.mjs";
import "path";
import "../_libs/lodash.camelcase.mjs";
import "../_libs/protobufjs.mjs";
import "../_libs/protobufjs__aspromise.mjs";
import "../_libs/protobufjs__base64.mjs";
import "../_libs/protobufjs__eventemitter.mjs";
import "../_libs/protobufjs__float.mjs";
import "../_libs/@protobufjs/inquire.mjs";
import "../_libs/protobufjs__utf8.mjs";
import "../_libs/protobufjs__pool.mjs";
import "../_libs/long.mjs";
import "../_libs/protobufjs__codegen.mjs";
import "../_libs/protobufjs__fetch.mjs";
import "../_libs/protobufjs__path.mjs";
function UploadPage() {
  const navigate = useNavigate();
  const [title, setTitle] = reactExports.useState("");
  const [team, setTeam] = reactExports.useState("Thunder VC");
  const [opponent, setOpponent] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  const [fileName, setFileName] = reactExports.useState(null);
  const [stage, setStage] = reactExports.useState("idle");
  const [progress, setProgress] = reactExports.useState(0);
  async function handleSubmit(e) {
    e.preventDefault();
    setStage("analyzing");
    setProgress(0);
    const steps = ["Ingesting footage…", "Detecting rallies…", "Tracking rotations…", "Scoring tactical patterns…", "Compiling report…"];
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 700));
      setProgress(Math.round((i + 1) / steps.length * 100));
    }
    setStage("done");
    setTimeout(() => navigate({
      to: "/analysis/$id",
      params: {
        id: "m-001"
      }
    }), 900);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppShell, { title: "Upload Match", subtitle: "Send footage to Scout for analysis", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6 max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:col-span-2 p-6 lg:p-8 shadow-card", children: [
      stage === "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "title", children: "Match title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "title", required: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Regional Quarterfinal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "team", children: "Your team" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "team", required: true, value: team, onChange: (e) => setTeam(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "opp", children: "Opponent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "opp", required: true, value: opponent, onChange: (e) => setOpponent(e.target.value), placeholder: "Coastal Spikes" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "date", children: "Match date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "date", type: "date", required: true, value: date, onChange: (e) => setDate(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Match video (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlay, { className: "size-8 text-muted-foreground mb-2" }),
            fileName ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: fileName }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: "Drop your match video" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: "MP4, MOV up to 5GB · or click to browse" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "video/*", className: "hidden", onChange: (e) => setFileName(e.target.files?.[0]?.name ?? null) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", size: "lg", className: "w-full gradient-accent text-white border-0 shadow-glow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-4 mr-2" }),
          " Analyze Match"
        ] })
      ] }),
      stage === "analyzing" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-12 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-16 mx-auto rounded-full gradient-accent flex items-center justify-center shadow-glow mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-7 text-white animate-spin" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Analyzing Match…" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Scout is breaking down rotations, rallies and tactics." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 max-w-md mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full gradient-accent transition-all duration-500", style: {
            width: `${progress}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-2 tabular-nums", children: [
            progress,
            "%"
          ] })
        ] })
      ] }),
      stage === "done" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-12 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-16 mx-auto rounded-full bg-success/15 text-success flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-8" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Analysis Complete" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Redirecting to your match report…" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card h-fit", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-4 text-accent" }),
        " What Scout analyzes"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 text-sm text-muted-foreground", children: ["Attack & serve success by zone", "Rotation efficiency", "Block timing & success", "Defensive coverage", "Tactical insights & drill plan"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 text-success shrink-0 mt-0.5" }),
        " ",
        f
      ] }, f)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-4 rounded-xl bg-muted/50 text-xs text-muted-foreground", children: [
        "Typical analysis time: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "3–5 minutes" }),
        " per full match."
      ] })
    ] })
  ] }) });
}
export {
  UploadPage as component
};
