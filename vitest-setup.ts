import '@testing-library/jest-dom';

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: class IntersectionObserver {
    observe = () => {};
    disconnect = () => {};
  },
});
