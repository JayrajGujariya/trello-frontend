import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
// import { AppRoutes } from "./routes";
import { App } from "./App";
import "./index.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./config/queryClient";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { store } from "./features/workspace/store/store";

  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </Provider>
    </React.StrictMode>
  );
