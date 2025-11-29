import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, addByAmount } from "./counterSlice.js";

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h2>Counter App</h2>
      <h3>Count: {count}</h3>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(reset())}>Reset</button>

      <div style={{ marginTop: 10 }}>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter a number"
        />
        <button onClick={() => dispatch(addByAmount(amount))}>
          Add
        </button>
      </div>
    </div>
  );
}
