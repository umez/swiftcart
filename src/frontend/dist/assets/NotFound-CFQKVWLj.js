import { j as jsxRuntimeExports, L as Link } from "./index-BmMKUfJf.js";
import { B as Button } from "./use-auth-DgO0tfHQ.js";
import { L as Layout, H as House } from "./Layout-BNiP0AGu.js";
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "not_found.page",
      className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 px-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-8xl select-none", children: "🛒" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-black text-foreground tracking-tight mb-2", children: "Page Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mx-auto", children: "Looks like this aisle doesn't exist. Let's get you back to the shopping floor." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "not_found.home_button",
            className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 font-bold",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
              "Back to Home"
            ]
          }
        ) })
      ]
    }
  ) });
}
export {
  NotFound as default
};
