import * as bsModule from 'bootstrap';
import 'bootstrap/dist/js/bootstrap.bundle.js';
let _bootstrap: typeof bsModule;

if (typeof globalThis !== 'undefined') {
  if (!(globalThis as any).bootstrap) {
    _bootstrap = bsModule;
    (globalThis as any).bootstrap = _bootstrap;
  } else {
    _bootstrap = (globalThis as any).bootstrap;

    Object.keys(bsModule).forEach((key) => {
      if (!(_bootstrap as any)[key]) {
        (_bootstrap as any)[key] = (bsModule as any)[key];
      }
    });
  }
} else {
  _bootstrap = bsModule;
}

// Named export
export const bootstrap = _bootstrap;

// Default export
export default _bootstrap;
