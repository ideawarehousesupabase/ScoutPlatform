import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as AppShell, C as Card } from "./card-DMhOOo5k.mjs";
import { B as Button, c as cn } from "./button-DjOZMqFS.mjs";
import { m as matches, v as videoMarkers } from "./mock-data-Blj8wE7T.mjs";
import "../_libs/firebase__firestore.mjs";
import "../_libs/firebase.mjs";
import { i as ArrowLeft, b as Clock, C as CircleCheck, j as CircleX, P as Play } from "../_libs/lucide-react.mjs";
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
function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}
function VideoPage() {
  const {
    id
  } = useParams({
    from: "/video/$id"
  });
  const match = matches.find((m) => m.id === id) ?? matches[0];
  const videoRef = reactExports.useRef(null);
  const [active, setActive] = reactExports.useState(null);
  function jumpTo(time, idx) {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play().catch(() => {
      });
    }
    setActive(idx);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Video Review", subtitle: `vs ${match.opponent} · highlight markers`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/analysis/$id", params: {
      id: match.id
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4 mr-2" }),
      "Back to analysis"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:col-span-2 p-3 shadow-card overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref: videoRef, controls: true, className: "w-full rounded-lg bg-black aspect-video", poster: "https://images.unsplash.com/photo-1592656094267-764a45160876?w=1200&q=80", children: /* @__PURE__ */ jsxRuntimeExports.jsx("source", { src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", type: "video/mp4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Click a marker on the right to jump to that moment." }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold mb-1 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-4 text-accent" }),
          " Timeline markers"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "AI-generated highlights" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: videoMarkers.map((m, idx) => {
          const Icon = m.type === "positive" ? CircleCheck : m.type === "negative" ? CircleX : Play;
          const color = m.type === "positive" ? "text-success" : m.type === "negative" ? "text-destructive" : "text-muted-foreground";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => jumpTo(m.time, idx), className: cn("w-full text-left p-3 rounded-lg border transition-colors flex items-center gap-3", active === idx ? "border-accent bg-accent/5" : "border-border hover:bg-muted/50"), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("size-4 shrink-0", color) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium truncate", children: m.label }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-sm tabular-nums text-muted-foreground", children: fmt(m.time) })
          ] }, idx);
        }) })
      ] })
    ] })
  ] });
}
export {
  VideoPage as component
};
