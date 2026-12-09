// Internal helpers, intentionally not re-exported from `index.ts`.
const defineProperty = Object.defineProperty; // cached so that later tampering with the global can't affect it

/** Define `__proto__` as an own data property without changing the target's prototype, only call it when `key === '__proto__'` */
export function defineOwnProtoProperty(target: any, value: any): void {
  defineProperty(target, '__proto__', { configurable: true, enumerable: true, writable: true, value });
}
