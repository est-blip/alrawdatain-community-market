import { QueryClient } from "@tanstack/react-query";
import { createRouter, isRedirect, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as formerAdminRoute } from "@/routes/admin";
import { Route as checkoutRoute } from "@/routes/checkout";
import { Route as orderConfirmationRoute } from "@/routes/order-confirmation";
import { Route as hiddenMembershipRoute } from "@/routes/vip";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("keeps the hidden VIP page as a real page, not a redirect", () => {
    expect(hiddenMembershipRoute.options.beforeLoad).toBeUndefined();
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/vip").at(-1)?.routeId).toBe("/vip");
  });
  it("permanently redirects the removed administration page to the storefront", () => {
    let result: unknown;
    try {
      const beforeLoad = formerAdminRoute.options.beforeLoad;
      if (typeof beforeLoad === "function") {
        beforeLoad({} as NonNullable<Parameters<typeof beforeLoad>[0]>);
      }
    } catch (error) {
      result = error;
    }
    expect(isRedirect(result)).toBe(true);
    if (!isRedirect(result)) throw new Error("Expected the former admin page to redirect");
    expect(result.options.to).toBe("/");
    expect(result.status).toBe(301);
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps cart, checkout and confirmation open to customers without an account", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(checkoutRoute.options.beforeLoad).toBeUndefined();

    for (const path of ["/cart", "/checkout", "/vip", "/otp", "/verification-pending", "/payment", "/order-confirmation"]) {
      const matches = router.matchRoutes(path);
      expect(matches.find((m) => m.routeId.includes("_authenticated"))?.routeId).toBeUndefined();
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });

  it("opens the confirmation page without order details instead of crashing", () => {
    const validator = orderConfirmationRoute.options.validateSearch as unknown;
    const run = (input: unknown) => {
      if (typeof validator === "function") return (validator as (s: unknown) => unknown)(input);
      if (validator && typeof (validator as { parse?: (s: unknown) => unknown }).parse === "function") {
        return (validator as { parse: (s: unknown) => unknown }).parse(input);
      }
      throw new Error("the confirmation page lost its address-bar validator");
    };

    expect(() => run({})).not.toThrow();
    expect(run({})).toEqual({});
    expect(() => run({ id: "ORD-1", method: "knet", total: 5.5 })).not.toThrow();
  });
});
