import { useEffect, useState } from 'react';

const ONE_SECOND_MS = 1000;

export function useCountdown() {
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return undefined;

    const timer = window.setTimeout(() => {
      setCountdown(current => current - 1);
    }, ONE_SECOND_MS);

    return () => window.clearTimeout(timer);
  }, [countdown]);

  return {
    countdown,
    isCounting: countdown > 0,
    startCountdown: setCountdown,
  };
}
