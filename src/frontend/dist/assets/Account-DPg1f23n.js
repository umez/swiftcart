import { j as jsxRuntimeExports, S as Skeleton, L as Link, r as reactExports } from "./index-BmMKUfJf.js";
import { g as getOrderStatusLabel, B as Badge, f as formatPrice } from "./types-C0xjmAWL.js";
import { c as createLucideIcon, u as useAuth, B as Button, S as ShieldCheck } from "./use-auth-DgO0tfHQ.js";
import { f as useMyOrders, g as useIsAdmin, L as Layout, h as LogIn } from "./Layout-BNiP0AGu.js";
import { P as Package } from "./package-CNuzd_RW.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-CernaclR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode);
function truncateId(id, len = 8) {
  return id.length > len ? `${id.slice(0, len)}…` : id;
}
function formatDate(nanos) {
  const ms = Number(nanos) / 1e6;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function statusClass(label) {
  switch (label) {
    case "Delivered":
      return "bg-primary text-primary-foreground";
    case "Confirmed":
      return "bg-secondary text-secondary-foreground";
    case "Cancelled":
      return "bg-destructive text-destructive-foreground";
    default:
      return "bg-muted text-muted-foreground border border-border";
  }
}
function OrderRow({ order, idx }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const statusLabel = getOrderStatusLabel(order.status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `account.order.item.${idx + 1}`,
      className: "border border-border rounded-xl overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `account.order.toggle.${idx + 1}`,
            onClick: () => setExpanded((v) => !v),
            className: "w-full flex items-center justify-between px-3.5 py-3 bg-card hover:bg-muted/40 transition-colors",
            "aria-expanded": expanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] font-bold text-foreground font-mono", children: [
                    "#",
                    truncateId(order.id.toString())
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `text-[10px] px-1.5 py-0 ${statusClass(statusLabel)}`,
                      children: statusLabel
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
                  formatDate(order.createdAt),
                  " · ",
                  order.items.length,
                  " item",
                  order.items.length !== 1 ? "s" : "",
                  " ·",
                  " ",
                  formatPrice(order.totalAmount)
                ] })
              ] }),
              expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border-t border-border divide-y divide-border", children: [
          order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-3.5 py-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-semibold text-foreground truncate", children: item.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                    "Qty: ",
                    item.quantity.toString(),
                    " ×",
                    " ",
                    formatPrice(item.unitPrice)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-bold text-foreground ml-3 flex-shrink-0", children: formatPrice(item.unitPrice * item.quantity) })
              ]
            },
            i
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between px-3.5 py-2 bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-bold text-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-black text-primary", children: formatPrice(order.totalAmount) })
          ] })
        ] })
      ]
    }
  );
}
function Account() {
  const { isAuthenticated, isInitializing, principal, login, logout } = useAuth();
  const { data: orders = [], isLoading } = useMyOrders();
  const { data: isAdmin } = useIsAdmin();
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" })
    ] }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "account.page",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "👤" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-black text-foreground", children: "Your Account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Log in to view your profile and order history" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "account.login_button",
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-bold gap-2 w-full max-w-xs",
              onClick: login,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
                "Login with Internet Identity"
              ]
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "account.page", className: "pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "👤" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium", children: "Principal ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-mono text-foreground truncate", children: principal ?? "—" })
        ] })
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", "data-ocid": "account.admin_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          className: "w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-bold",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
            "Admin Dashboard"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-black text-foreground mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
        "My Orders"
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[60px] rounded-xl" }, i)) }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "account.orders_empty_state",
          className: "flex flex-col items-center justify-center py-10 gap-3 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-6 h-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No orders yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Your order history will appear here" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "account.shop_button",
                size: "sm",
                className: "bg-accent text-accent-foreground hover:bg-accent/90 font-bold",
                children: "Start Shopping"
              }
            ) })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "account.orders_list", className: "space-y-2", children: orders.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderRow, { order, idx }, order.id.toString())) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        "data-ocid": "account.logout_button",
        variant: "outline",
        className: "w-full gap-2 text-destructive border-destructive/40 hover:bg-destructive hover:text-destructive-foreground font-semibold",
        onClick: logout,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
          "Sign Out"
        ]
      }
    ) })
  ] }) });
}
export {
  Account as default
};
