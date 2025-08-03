import { AppLayout } from "@/components";
import { AuthRoutes } from "@/features/auth/routes";
import { HomeRoutes } from "@/features/home/router";
import { PageNotFound } from "@/features/workspace/componants/PageNotFound";
import { WorkSpaceRoutes } from "@/features/workspace/router";
import { createBrowserRouter, type RouteObject } from "react-router";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path:'',
        element:<HomeRoutes/>
      },
      {
        path: "/auth/*",
        element: <AuthRoutes />,
      },
      {
        path: "/workspace/*",
        element: <WorkSpaceRoutes />,
      },
      {
        path: "/*",
        element: <PageNotFound />,
      }
    ],
  },
];

export const router = createBrowserRouter(routes);
