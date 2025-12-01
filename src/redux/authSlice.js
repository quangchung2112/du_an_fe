import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../config/configAxios";

// Async login
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await axiosInstance.post("/v1/users/login", { email, password });
      if (response.data.success) {
        // lưu token vào localStorage
        localStorage.setItem("accessToken", response.data.result);
        return response.data;
      } else {
        return thunkAPI.rejectWithValue(response.data.message);
      }
    } catch (err) {
      return thunkAPI.rejectWithValue("Không thể kết nối server");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: !!localStorage.getItem("accessToken"),
    token: localStorage.getItem("accessToken") || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      localStorage.removeItem("accessToken");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.token = action.payload.result;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login thất bại";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;