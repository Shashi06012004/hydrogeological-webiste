import "@testing-library/jest-dom";

if (typeof window !== "undefined" && !("IntersectionObserver" in window)) {
  window.IntersectionObserver = class IntersectionObserver {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  };
}
