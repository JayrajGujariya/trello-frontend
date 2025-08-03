import type { FC } from "react";
import { Route } from "react-router";
import { Routes } from "react-router";
import { Home } from "./componants/Home";

export const HomeRoutes: FC = () => {
  return (
    <Routes>
      <Route index element={<Home/>} />
    </Routes>
  );
};
