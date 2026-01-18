import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./features/DataSlice";
import busBookReducer from "./features/busBookSlice";

const store = configureStore({
  reducer: {
    data: dataReducer,
    busBook: busBookReducer,
  },
});

export default store;
