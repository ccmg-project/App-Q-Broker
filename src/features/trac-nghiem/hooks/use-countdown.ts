import * as React from 'react';

export function useCountdown(totalSeconds: number, initialElapsed = 0) {
  const [remaining, setRemaining] = React.useState(
    Math.max(totalSeconds - initialElapsed, 0),
  );

  React.useEffect(() => {
    if (remaining <= 0)
      return;
    const timer = setInterval(() => setRemaining(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [remaining]);

  const mm = Math.floor(remaining / 60);
  const ss = remaining % 60;
  const display = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  const elapsed = totalSeconds - remaining;

  return { display, remaining, elapsed };
}
