import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";

/** Test stand-in for react-router's MemoryRouter: renders `ui` inside a loaded TanStack router at `url`. */
export async function renderAt(ui: ReactNode, url = "/") {
  const root = createRootRoute({ component: () => <>{ui}</>, notFoundComponent: () => null });
  const any = createRoute({ getParentRoute: () => root, path: "$", component: () => null });
  const router = createRouter({
    routeTree: root.addChildren([any]),
    history: createMemoryHistory({ initialEntries: [url] }),
  });
  await router.load();
  return render(<RouterProvider router={router} />);
}
