import { j as jsxRuntimeExports } from "./_libs/react.mjs";
import { e as useParams, L as Link } from "./_libs/tanstack__react-router.mjs";
import { A as AppShell, C as Card } from "./_ssr/card-DMhOOo5k.mjs";
import { B as Button } from "./_ssr/button-DjOZMqFS.mjs";
import { B as Badge } from "./_ssr/badge-YM7oB01y.mjs";
import { p as players } from "./_ssr/mock-data-Blj8wE7T.mjs";
import "./_libs/firebase__firestore.mjs";
import "./_libs/firebase.mjs";
import { i as ArrowLeft, g as TrendingUp, l as TriangleAlert } from "./_libs/lucide-react.mjs";
import { R as ResponsiveContainer, a as RadarChart, P as PolarGrid, b as PolarAngleAxis, c as PolarRadiusAxis, d as Radar } from "./_libs/recharts.mjs";
import "./_libs/tanstack__router-core.mjs";
import "./_libs/tanstack__history.mjs";
import "./_libs/cookie-es.mjs";
import "./_libs/seroval.mjs";
import "./_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "./_libs/react-dom.mjs";
import "async_hooks";
import "stream";
import "util";
import "crypto";
import "./_libs/isbot.mjs";
import "./_ssr/auth-a1d72Hgx.mjs";
import "./_libs/firebase__app.mjs";
import "./_libs/firebase__component.mjs";
import "./_libs/firebase__util.mjs";
import "./_libs/firebase__logger.mjs";
import "./_libs/idb.mjs";
import "./_libs/radix-ui__react-slot.mjs";
import "./_libs/radix-ui__react-compose-refs.mjs";
import "./_libs/class-variance-authority.mjs";
import "./_libs/clsx.mjs";
import "./_libs/tailwind-merge.mjs";
import "./_libs/firebase__webchannel-wrapper.mjs";
import "./_libs/@grpc/grpc-js.mjs";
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
import "./_libs/@grpc/proto-loader.mjs";
import "path";
import "./_libs/lodash.camelcase.mjs";
import "./_libs/protobufjs.mjs";
import "./_libs/protobufjs__aspromise.mjs";
import "./_libs/protobufjs__base64.mjs";
import "./_libs/protobufjs__eventemitter.mjs";
import "./_libs/protobufjs__float.mjs";
import "./_libs/@protobufjs/inquire.mjs";
import "./_libs/protobufjs__utf8.mjs";
import "./_libs/protobufjs__pool.mjs";
import "./_libs/long.mjs";
import "./_libs/protobufjs__codegen.mjs";
import "./_libs/protobufjs__fetch.mjs";
import "./_libs/protobufjs__path.mjs";
import "./_libs/lodash.mjs";
import "./_libs/react-smooth.mjs";
import "./_libs/prop-types.mjs";
import "./_libs/fast-equals.mjs";
import "./_libs/tiny-invariant.mjs";
import "./_libs/react-is.mjs";
import "./_libs/d3-shape.mjs";
import "./_libs/d3-path.mjs";
import "./_libs/victory-vendor.mjs";
import "./_libs/d3-scale.mjs";
import "./_libs/internmap.mjs";
import "./_libs/d3-array.mjs";
import "./_libs/d3-time-format.mjs";
import "./_libs/d3-time.mjs";
import "./_libs/d3-interpolate.mjs";
import "./_libs/d3-color.mjs";
import "./_libs/d3-format.mjs";
import "./_libs/recharts-scale.mjs";
import "./_libs/decimal.js-light.mjs";
import "./_libs/eventemitter3.mjs";
function PlayerDetail() {
  const {
    id
  } = useParams({
    from: "/players/$id"
  });
  const player = players.find((p) => p.id === id) ?? players[0];
  const radarData = [{
    skill: "Attack",
    value: player.attack
  }, {
    skill: "Serve",
    value: player.serve
  }, {
    skill: "Defense",
    value: player.defense
  }, {
    skill: "Receive",
    value: Math.round((player.defense + player.serve) / 2)
  }, {
    skill: "Block",
    value: Math.round((player.attack + player.defense) / 2)
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: player.name, subtitle: `${player.position} · #${player.number}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/players", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4 mr-2" }),
      "All players"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card gradient-court text-white border-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "size-20 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center font-display font-bold text-3xl mb-4", children: [
          "#",
          player.number
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: player.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-white/15 text-white border-0 mt-2", children: player.position }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/15", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/60", children: "Attack" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-xl tabular-nums", children: [
              player.attack,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/60", children: "Serve" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-xl tabular-nums", children: [
              player.serve,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/60", children: "Defense" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-xl tabular-nums", children: [
              player.defense,
              "%"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:col-span-2 p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold mb-1", children: "Skill profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Aggregate across recent matches" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(RadarChart, { data: radarData, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarGrid, { stroke: "var(--border)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarAngleAxis, { dataKey: "skill", tick: {
            fill: "var(--muted-foreground)",
            fontSize: 12
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PolarRadiusAxis, { tick: false, axisLine: false, domain: [0, 100] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radar, { dataKey: "value", stroke: "var(--accent)", fill: "var(--accent)", fillOpacity: 0.35 })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 text-success", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "size-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg", children: "Strengths" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: player.strengths.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 size-1.5 rounded-full bg-success shrink-0" }),
          s
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 text-accent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg", children: "Areas for improvement" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: player.improvements.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 size-1.5 rounded-full bg-accent shrink-0" }),
          s
        ] }, i)) })
      ] })
    ] })
  ] });
}
export {
  PlayerDetail as component
};
