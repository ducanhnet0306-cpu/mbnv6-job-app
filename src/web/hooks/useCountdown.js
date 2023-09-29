import { useState, useEffect, useRef } from 'react';

export const useCountdown = (initial = 30) => {
  const [counter, setCounter] = useState(initial);
  const [restartCounter, setRestartCounter] = useState(0);

  const intervalRef = useRef();
  intervalRef.current = counter;

  useEffect(() => {
    let _timer = setInterval(() => {
      if (intervalRef.current == 0) {
        clearInterval(_timer);
      } else setCounter(intervalRef.current - 1);
    }, 1000);
    return () => clearInterval(_timer);
  }, [restartCounter]);

  const resetCounter = (value = initial) => {
    setCounter(value);
    setRestartCounter(restartCounter + 1);
  };

  return { counter, resetCounter };
};
