"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const bookSeats = createAsyncThunk(
  "bus/bookSeats",
  async ({ busId, seatIds }) => {
    // Bus find by journeyId
    const res = await fetch(
      `http://localhost:3001/buses?journeyId=${busId}`
    );
    const data = await res.json();
    const busData = data[0];

    // Update seats
    const updatedSeats = busData.bus.seats.map((seat) =>
      seatIds.includes(seat.id)
        ? { ...seat, status: "booked" }
        : seat
    );

    // PATCH using internal id
    await fetch(`http://localhost:3001/buses/${busData.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bus: {
          ...busData.bus,
          seats: updatedSeats,
        },
      }),
    });

    return true;
  }
);

const busBookSlice = createSlice({
  name: "busBook",
  initialState: {
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(bookSeats.pending, (state) => {
        state.loading = true;
      })
      .addCase(bookSeats.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(bookSeats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default busBookSlice.reducer;
