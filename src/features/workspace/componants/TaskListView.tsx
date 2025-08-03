import type { FC } from "react";
import Layout from "./Layout";
import { ListView } from "./ListView";

export const TaskListView: FC = () => {
  return (
    <Layout>
      <ListView />
    </Layout>
  );
};
