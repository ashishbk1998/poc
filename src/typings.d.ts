declare module 'dygraphs' {
  export default class Dygraph {
    constructor(
      element: HTMLElement,
      data: any,
      options?: any
    );
    updateOptions(options: any): void;
    resetZoom(): void;
  }
}
