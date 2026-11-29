// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

const canvasContext = new Proxy({}, {
  get(target, property) {
    if (property === 'createLinearGradient' || property === 'createRadialGradient') return () => ({ addColorStop: jest.fn() });
    if (!(property in target)) target[property] = jest.fn();
    return target[property];
  },
  set(target, property, value) { target[property] = value; return true; }
});

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  value: () => canvasContext
});
window.requestAnimationFrame = jest.fn(() => 1);
window.cancelAnimationFrame = jest.fn();
