import React, { useEffect, useState } from "react";

interface TimerProps {
  timerStart: number;
}

const Timer: React.FC<TimerProps> = ({ timerStart }) => {
  // State to store the elapsed time in milliseconds
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    // The start comes from the server, whose clock may be ahead of ours.
    const update = () => setElapsedTime(Math.max(0, Date.now() - timerStart));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timerStart]);

  // Function to format the elapsed time into hours, minutes, and seconds
  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {formatTime(elapsedTime)}
    </span>
  );
};

export default Timer;
