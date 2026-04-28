import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice"; // kuch bhii naam de sakta hu userSlice ki jagha , ye reducer hee
import messageSlice from "./messageSlice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    message: messageSlice,
  },
});
