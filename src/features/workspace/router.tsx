import type { FC } from "react";
import { Route, Routes } from "react-router";
import { TaskCardView } from "./componants/TaskCardView";
import { IsAuthorizedUser } from "../auth/route-protector/IsAuthorizedUser";
import { PageNotFound } from "./componants/PageNotFound";

export const WorkSpaceRoutes: FC = () => {
  return (
    <Routes>
      <Route
        index
        element={
          <IsAuthorizedUser>
            <TaskCardView />
          </IsAuthorizedUser>
        }
      />
       {/* <Route
        path="/edit"
        element={
          <IsAuthorizedUser>
             <FormEdit/>
          </IsAuthorizedUser>
        }
      /> */}
      <Route
        index
        path="/*" 
        element={
          <IsAuthorizedUser>
             <PageNotFound/>
          </IsAuthorizedUser>
        }
      />
    </Routes>
  );
};
