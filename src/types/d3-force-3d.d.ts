declare module 'd3-force-3d' {
  export interface SimNode {
    id: string;
    x?: number;
    y?: number;
    z?: number;
    vx?: number;
    vy?: number;
    vz?: number;
    fx?: number | null;
    fy?: number | null;
    fz?: number | null;
  }

  export interface SimLink<N extends SimNode = SimNode> {
    id?: string;
    source: string | N;
    target: string | N;
  }

  export interface ForceSimulation<N extends SimNode = SimNode> {
    numDimensions(dim: number): this;
    nodes(): N[];
    nodes(nodes: N[]): this;
    force(name: string): unknown;
    force(name: string, force: unknown): this;
    alpha(a: number): this;
    alphaDecay(d: number): this;
    velocityDecay(d: number): this;
    tick(iterations?: number): this;
    stop(): this;
    restart(): this;
  }

  export function forceSimulation<N extends SimNode = SimNode>(
    nodes?: N[],
    numDimensions?: number,
  ): ForceSimulation<N>;

  export function forceManyBody<N extends SimNode = SimNode>(): {
    strength(s: number | ((node: N) => number)): ReturnType<typeof forceManyBody<N>>;
    distanceMax(d: number): ReturnType<typeof forceManyBody<N>>;
  };

  export function forceLink<N extends SimNode = SimNode, L extends SimLink<N> = SimLink<N>>(
    links?: L[],
  ): {
    id(fn: (node: N) => string): ReturnType<typeof forceLink<N, L>>;
    distance(d: number | ((link: L) => number)): ReturnType<typeof forceLink<N, L>>;
    strength(s: number | ((link: L) => number)): ReturnType<typeof forceLink<N, L>>;
  };

  export function forceCenter(x?: number, y?: number, z?: number): unknown;
  export function forceX(x?: number): { strength(s: number): unknown };
  export function forceY(y?: number): { strength(s: number): unknown };
  export function forceZ(z?: number): { strength(s: number): unknown };
}
