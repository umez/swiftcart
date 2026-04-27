import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BmMKUfJf.js";
import { u as useAuth, S as ShieldCheck, B as Button } from "./use-auth-DgO0tfHQ.js";
import { L as LoaderCircle } from "./loader-circle-DvMBdMtj.js";
import { Z as Zap } from "./zap-iVOSMkAE.js";
const perks = [
  { emoji: "⚡", text: "10-minute delivery" },
  { emoji: "🛡️", text: "Secure decentralised login" },
  { emoji: "🎁", text: "Exclusive member deals" }
];
function Login() {
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [isAuthenticated, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "login.page",
      className: "min-h-screen bg-background flex flex-col items-center justify-center px-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl font-black tracking-tight text-foreground font-display", children: [
            "Swift",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "Cart" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Groceries at the speed of light" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm bg-card border border-border rounded-xl p-6 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: "Sign in" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Use Internet Identity — no passwords, no tracking." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mb-6", children: perks.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-sm text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: p.emoji }),
                p.text
              ]
            },
            p.text
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "login.submit_button",
              className: "w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-[15px] gap-2",
              onClick: login,
              disabled: isLoggingIn,
              children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                "Connecting…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                "Continue with Internet Identity"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center mt-4", children: "By continuing you agree to our Terms of Service." })
        ] })
      ]
    }
  );
}
export {
  Login as default
};
