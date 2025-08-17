export function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}


export function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
