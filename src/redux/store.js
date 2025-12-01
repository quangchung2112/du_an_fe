import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"; // file vừa tạo

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // Thêm các slice khác nếu nhóm có
  },
});