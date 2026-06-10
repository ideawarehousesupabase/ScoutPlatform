import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as AppShell, C as Card } from "./card-DMhOOo5k.mjs";
import { B as Button } from "./button-DjOZMqFS.mjs";
import { m as matches, r as report } from "./mock-data-Blj8wE7T.mjs";
import "../_libs/firebase__firestore.mjs";
import "../_libs/firebase.mjs";
import { i as ArrowLeft, k as Download, D as Dumbbell, g as TrendingUp, l as TriangleAlert, T as Target } from "../_libs/lucide-react.mjs";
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
function Section({
  title,
  icon: Icon,
  items,
  tone
}) {
  const toneMap = {
    success: "bg-success/10 text-success border-success/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
    accent: "bg-accent/10 text-accent border-accent/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-10 rounded-lg border flex items-center justify-center mb-4 ${toneMap[tone]}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg mb-3", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "text-sm flex items-start gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `mt-1.5 size-1.5 rounded-full shrink-0 ${tone === "success" ? "bg-success" : tone === "destructive" ? "bg-destructive" : "bg-accent"}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
    ] }, i)) })
  ] });
}
function ReportPage() {
  const {
    id
  } = useParams({
    from: "/report/$id"
  });
  const match = matches.find((m) => m.id === id) ?? matches[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Tactical Report", subtitle: `vs ${match.opponent} · ${match.date}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/analysis/$id", params: {
        id: match.id
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4 mr-2" }),
        "Back to analysis"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4 mr-2" }),
          "Export PDF"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/drills", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "gradient-accent text-white border-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { className: "size-4 mr-2" }),
          "View drill plan"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-8 mb-6 shadow-card gradient-court text-white border-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-white/60 mb-2", children: "Coach’s briefing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl lg:text-3xl font-bold mb-3", children: "Match conclusions & action plan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 max-w-3xl", children: "A structured breakdown of what worked, what didn’t, and where to focus the next training block. Each recommendation links to a Scout-generated drill targeting that specific weakness." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Strengths", icon: TrendingUp, items: report.strengths, tone: "success" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Weaknesses", icon: TriangleAlert, items: report.weaknesses, tone: "destructive" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "Recommendations", icon: Target, items: report.recommendations, tone: "accent" })
    ] })
  ] });
}
export {
  ReportPage as component
};
