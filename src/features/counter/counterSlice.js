import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value++ },
    decrement: (state) => { state.value-- },
    reset: (state) => { state.value = 0 },
    addByAmount: (state, action) => {
      state.value += Number(action.payload) || 0;
    }
  }
});

export const { increment, decrement, reset, addByAmount } = counterSlice.actions;
export default counterSlice.reducer;
