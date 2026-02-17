class IntersectionObserverMock {
  constructor(callback, options) {
    this.callback = callback;
    this.options = options;
    this.elements = new Set(); // Almacena los elementos observados
  }

  observe(element) {
    this.elements.add(element);
    // Simula la llamada al callback inmediatamente (ajusta según tus necesidades)
    this.callback([{ isIntersecting: true, target: element }], this);
  }

  unobserve(element) {
    this.elements.delete(element);
  }

  disconnect() {
    this.elements.clear();
  }

  takeRecords() {
    // Devuelve una lista simulada de entradas de intersección
    return Array.from(this.elements).map((element) => ({
      isIntersecting: true,
      target: element,
    }));
  }
}

// Agrega las propiedades necesarias al prototipo
Object.defineProperty(IntersectionObserverMock, 'prototype', {
  value: {
    root: null,
    rootMargin: '0px',
    thresholds: [0],
  },
});

// Asigna el mock global
global.IntersectionObserver = IntersectionObserverMock;
