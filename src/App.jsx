import React, { useState, useEffect, useRef } from "react";
import "./styles.css";

function App() {
  const [breakLen, setBreakLen] = useState(5);
  const [sessionLen, setSessionLen] = useState(25);
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState("Session");

  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // format mm:ss
  const formatTime = (t) => {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  // timer logic
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          if (prev === 0) {
            audioRef.current.play();

            if (label === "Session") {
              setLabel("Break");
              return breakLen * 60;
            } else {
              setLabel("Session");
              return sessionLen * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, breakLen, sessionLen, label]);

  // controls
  const reset = () => {
    clearInterval(intervalRef.current);
    setBreakLen(5);
    setSessionLen(25);
    setTime(25 * 60);
    setRunning(false);
    setLabel("Session");

    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  return (
    <div id="clock">

      <h2 id="break-label">Break Length</h2>
      <button id="break-decrement" onClick={() => breakLen > 1 && setBreakLen(breakLen - 1)}>-</button>
      <span id="break-length">{breakLen}</span>
      <button id="break-increment" onClick={() => breakLen < 60 && setBreakLen(breakLen + 1)}>+</button>

      <h2 id="session-label">Session Length</h2>
      <button id="session-decrement" onClick={() => sessionLen > 1 && setSessionLen(sessionLen - 1)}>-</button>
      <span id="session-length">{sessionLen}</span>
      <button id="session-increment" onClick={() => sessionLen < 60 && setSessionLen(sessionLen + 1)}>+</button>

      <h2 id="timer-label">{label}</h2>
      <h1 id="time-left">{formatTime(time)}</h1>

      <button id="start_stop" onClick={() => setRunning(!running)}>Start/Stop</button>
      <button id="reset" onClick={reset}>Reset</button>

      <audio
        id="beep"
        ref={audioRef}
        src="https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"
      />
    </div>
  );
}

export default App;