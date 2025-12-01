import React from "react";
import Counter from "./features/counter/Counter.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="app-wrap">
      <div className="counter-card">
        <h1 className="title">Counter Application using Redux</h1>
      
        <div className="counter-inner">
          <Counter />
        </div>

        <div className="card-footer">
          </div>
      </div>
    </div>
  );
}
