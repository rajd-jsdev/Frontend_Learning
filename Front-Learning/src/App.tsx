import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState<number>(0);
  const [steps, setSteps] = useState<number>(1);

  const handleChange = (action: number) => {
    if (count + steps * action < 0) {
      setCount(0);
    } else if (count + steps * action > 100) {
      setCount(100);
    } else if (action == 0) {
      setCount(0);
    } else {
      setCount((p) => p + action * steps);
    }
  };

  return (
    <>
      <h1>{count}</h1>
      <button
        onClick={() => {
          handleChange(1);
        }}
      >
        Incr
      </button>
      <button
        onClick={() => {
          handleChange(-1);
        }}
      >
        Dec
      </button>
      <button
        onClick={() => {
          handleChange(0);
        }}
      >
        reset
      </button>
      <input
        min={1}
        max={100}
        type="number"
        onChange={(e) => setSteps(Number(e.target.value))}
        value={steps}
      />
    </>
  );
}

export default App;
