import type { FC } from "react";
import { Route } from "react-router";
import { Routes } from "react-router";
import { LoginPage } from "./componants/LoginPage";
import { SignupPage } from "./componants/SignupPage";

export const AuthRoutes: FC = () => {
  return (
    <Routes>
      <Route index element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  );
};
