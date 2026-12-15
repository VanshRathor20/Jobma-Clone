import { useEffect, useRef, useState } from 'react';

const useTimer = () => {
  const [remainingTime, setremainingTime] = useState(-1);
  const [isRunning, setisRunning] = useState(false);
  const timerRef = useRef();

  useEffect(() => {
    if (!isRunning || remainingTime <= 0) {
      clearInterval(timerRef.current);

      if (remainingTime <= 0) {
        setisRunning(false);
      }

      return;
    }

    timerRef.current = setInterval(() => {
      setremainingTime(pre => pre - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isRunning, remainingTime]);

  const setTime = timeInSec => {
    setremainingTime(timeInSec);
  };

  const clearTime = () => {
    setremainingTime(0);
  };

  const startTimer = () => {
    setisRunning(true);
  };

  return {
    setTime,
    clearTime,
    startTimer,
    remainingTime,
  };
};

export default useTimer;
