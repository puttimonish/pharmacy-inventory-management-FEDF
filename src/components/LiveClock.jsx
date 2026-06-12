import { useState, useEffect } from "react";

function LiveClock() {

  const [time, setTime] =
    useState(
      new Date()
    );

  useEffect(() => {

    const timer =
      setInterval(() => {

        setTime(
          new Date()
        );

      }, 1000);

    return () =>
      clearInterval(
        timer
      );

  }, []);

  return (

    <div className="card">

      <h2>
        🕒 Live Time
      </h2>

      <h1>
        {
          time.toLocaleTimeString()
        }
      </h1>

      <p>
        {
          time.toDateString()
        }
      </p>

    </div>

  );

}

export default LiveClock;