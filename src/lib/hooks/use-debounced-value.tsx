import * as React from 'react';

export function useDebouncedValue<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  React.useEffect(() => {
    const timeout = setTimeout(setDebouncedValue, delay, value);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
}
