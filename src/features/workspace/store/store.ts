import { configureStore } from "@reduxjs/toolkit";
import formStateReducer from "./formStateSlice";

export const store = configureStore({
  reducer: {
    // listSlice: listReducer,
    formStateSlice: formStateReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
