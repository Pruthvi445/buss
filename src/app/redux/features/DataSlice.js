// "use client";
// import { createSlice } from "@reduxjs/toolkit";
// import busDataJson from "@/app/data/allBuses.json"; 

// const dataSlice = createSlice({
//   name: "data",
//   initialState: {
//     allBuses: busDataJson.buses, 
//     selectedBus: null,           
//     selectedSeat: {
//       seatids: [],
//       price: 0,
//     },
//   },
//   reducers: {
//     setSelectedBus: (state, action) => {
//       state.selectedBus = action.payload;
//       state.selectedSeat = { seatids: [], price: 0 };
//     },
//     setSelectedSeat: (state, action) => {
//       state.selectedSeat = action.payload;
//     },
//   },
// });

// export const { setSelectedBus, setSelectedSeat } = dataSlice.actions;
// export default dataSlice.reducer;

"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 🔹 API CALL to json-server
export const fetchBuses = createAsyncThunk(
  "data/fetchBuses",
  async () => {
    const res = await fetch("http://localhost:3001/buses");
    if (!res.ok) throw new Error("Failed to fetch buses");
    return await res.json();
  }
);

const dataSlice = createSlice({
  name: "data",
  initialState: {
    allBuses: [],
    loading: false,
    error: null,
    selectedBus: null,
    selectedSeat: {
      busID: null,
      seatids: [],
      price: 0,
    },
  },
  reducers: {
    setSelectedBus: (state, action) => {
      state.selectedBus = action.payload;
      state.selectedSeat = { seatids: [], price: 0 };
    },
    setSelectedSeat: (state, action) => {
      state.selectedSeat = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBuses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBuses.fulfilled, (state, action) => {
        state.loading = false;
        state.allBuses = action.payload;
      })
      .addCase(fetchBuses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSelectedBus, setSelectedSeat } = dataSlice.actions;
export default dataSlice.reducer;