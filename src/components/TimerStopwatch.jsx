import React, { useEffect, useState } from "react";

const TimerStopwatch = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000); // update every second
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer); // cleanup on unmount
  }, [running]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart (2, "0" )}`;
  };

  return (
    
    <div className="text-center p-4">
        
        STOP WATCH
      <h1 className="text-3xl mb-4">{formatTime(time)}</h1>
      <button
        onClick={() => setRunning(true)}
        className="m-1 px-4 py-2 bg-green-500 text-white rounded"
      >
        Start
      </button>
      <button
        onClick={() => setRunning(false)}
        className="m-1 px-4 py-2 bg-yellow-500 text-white rounded"
      >
        Stop
      </button>
      <button
        onClick={() => {
          setTime(0);
          setRunning(false);
        }}
        className="m-1 px-4 py-2 bg-red-500 text-white rounded"
      >
        Reset
      </button>
    </div>
  );
};

export default TimerStopwatch;
