export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs: number,
) {
  let timeoutId: number | undefined;

  return (...args: TArgs) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => fn(...args), delayMs);
  };
}

// TODO: use this once viewport-driven fetching needs debouncing. The starter intentionally fetches immediately.
