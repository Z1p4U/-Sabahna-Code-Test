import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { http } from "@/constants/axios";
import { endpoints } from "@/constants/environment";
import type { ApiSaleRow } from "@/constants/config";

type SalesState = {
  rows: ApiSaleRow[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: SalesState = {
  rows: [],
  status: "idle",
  error: undefined,
};

export const loadSales = createAsyncThunk<
  ApiSaleRow[],
  void,
  { rejectValue: string }
>("sales/loadSales", async (_, thunkApi) => {
  try {
    const res = await http.get<ApiSaleRow[]>(endpoints.SALES);
    return res.data ?? [];
  } catch (err: any) {
    return thunkApi.rejectWithValue(err?.message || "Failed to load sales");
  }
});

const salesSlice = createSlice({
  name: "sales",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(loadSales.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(loadSales.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.rows = action.payload ?? [];
      })
      .addCase(loadSales.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load sales";
      });
  },
});

export default salesSlice.reducer;
