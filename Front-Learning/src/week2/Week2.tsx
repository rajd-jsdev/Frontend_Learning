import { useEffect, useState } from "react";

export default function Week2() {
  const [time, setTime] = useState<number>(0);
  const [_, setinter] = useState<null | number>(null);
  const [step, setstep] = useState<number>(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => prev + step);
    }, 1000);
    setinter(interval);

    return () => {
      clearInterval(interval);
      setinter(null);
    };
  }, [step]);

  return (
    <>
      <h1 className="text-center">Counter {time}</h1>
      <button
        onClick={() => {
          setTime(0);
          setinter(null);
        }}
      >
        Reset
      </button>
      <input value={step} onChange={(e) => setstep(Number(e.target.value))} />
    </>
  );
}
