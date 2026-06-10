import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as AppShell, C as Card } from "./card-DMhOOo5k.mjs";
import { B as Button } from "./button-DjOZMqFS.mjs";
import { B as Badge } from "./badge-YM7oB01y.mjs";
import { a as dashboardStats, m as matches } from "./mock-data-Blj8wE7T.mjs";
import "../_libs/firebase__firestore.mjs";
import "../_libs/firebase.mjs";
import { A as ArrowRight, e as ChartColumn, f as Trophy, D as Dumbbell, U as Upload, g as TrendingUp, h as Activity } from "../_libs/lucide-react.mjs";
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
function DashboardPage() {
  const stats = [{
    label: "Matches Analyzed",
    value: dashboardStats.matchesAnalyzed,
    icon: ChartColumn,
    change: "+2 this month",
    color: "text-chart-2"
  }, {
    label: "Win Rate",
    value: `${dashboardStats.winRate}%`,
    icon: Trophy,
    change: "+8% vs last",
    color: "text-success"
  }, {
    label: "Training Recommendations",
    value: dashboardStats.trainingRecommendations,
    icon: Dumbbell,
    change: "4 active",
    color: "text-accent"
  }, {
    label: "Recent Uploads",
    value: dashboardStats.recentUploads,
    icon: Upload,
    change: "Last 7 days",
    color: "text-chart-5"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Dashboard", subtitle: "Performance overview for Thunder VC", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gradient-court text-white rounded-2xl p-6 lg:p-8 mb-6 flex flex-col lg:flex-row lg:items-center gap-6 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground border-0 mb-3", children: "Last analyzed · Today" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold", children: "Welcome back, Coach." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mt-2 max-w-xl", children: "Your latest match against Coastal Spikes is ready. Three new tactical insights and a drill plan are waiting." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/analysis/$id", params: {
        id: "m-001"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "lg", className: "gradient-accent text-white border-0 shadow-glow", children: [
        "View latest analysis ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4 ml-2" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "p-5 shadow-card border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-bold mt-2", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "size-3" }),
          " ",
          s.change
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-10 rounded-lg bg-muted flex items-center justify-center ${s.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "size-5" }) })
    ] }) }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:col-span-2 p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold", children: "Recent Matches" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/matches", className: "text-sm text-accent hover:underline", children: "View all" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: matches.slice(0, 4).map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/analysis/$id", params: {
          id: m.id
        }, className: "flex items-center gap-4 py-4 hover:bg-muted/40 -mx-2 px-2 rounded-lg transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-10 rounded-lg flex items-center justify-center font-display font-bold text-sm ${m.result === "W" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`, children: m.result }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium truncate", children: [
              "Thunder VC vs ",
              m.opponent
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              m.date,
              " · ",
              m.title
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-lg tabular-nums", children: m.score }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4 text-muted-foreground" })
        ] }, m.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold mb-4", children: "Quick actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/upload", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "w-full justify-start h-auto py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "size-4 mr-3 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "Upload match" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Start a new analysis" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/matches", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "w-full justify-start h-auto py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-4 mr-3 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "View reports" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Browse match library" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/drills", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "w-full justify-start h-auto py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { className: "size-4 mr-3 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: "Training plans" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Drill recommendations" })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-4 rounded-xl bg-muted/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-medium mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "size-4 text-accent" }),
            " Team momentum"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Win rate trending up over last 5 matches. Keep emphasizing Zone 4 attacks." })
        ] })
      ] })
    ] })
  ] });
}
export {
  DashboardPage as component
};
