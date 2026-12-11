import React, {bootstrap, useEffect, UseRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const initialDataRef = useRef(null);
  if (initialDataRef.current === null) {
    const savedRaw = localStorage.getItem('stopwatch');
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      console.log(`Przywrócono: ${parsed.seconds} s, okrążeń: ${parsed.laps.length}`);
      initialDataRef.current = {
        seconds: parsed.seconds || 0,
        laps: Array.isArray(parsed.laps) ? parsed.laps : [],
      };
    } else {
      initialDataRef.current = {
        seconds: 0,
        laps: [],
      };
    }
  }
  };
  
  const [seconds, setSeconds] = useState(initialDataRef.current.seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(initialDataRef.current.laps);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const saveStateToStorage = (currentSeconds, currentLaps) => {
    const stateToSave = {
      seconds: currentSeconds,
      laps: currentLaps,
    };
    localStorage.setItem('stopwatch', JSON.stringify(stateToSave));
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    saveStateToStorage(seconds, laps);
  };

  const handleLap = () => {
    const updatedLaps = [...laps, seconds];
    setLaps(updatedLaps);
    console.log(updatedLaps);
    saveStateToStorage(seconds, updatedLaps);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    saveStateToStorage(0, []);
  };

  const handleClearMemory = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    localStorage.removeItem('stopwatch');
    console.log('Pamięć wyczyszczona');
  };