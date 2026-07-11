export const heroSceneColors = {
  keyLight: "#0ea5e9",
  fillLight: "#14b8a6",
  sphere: "#0891b2",
  torus: "#8b5cf6",
  networkLine: "#0891b2",
  node: "#0f766e",
  nodeHub: "#0369a1",
  particle: "#0891b2",
  moon: "#e0f2fe",
  moonAccent: "#67e8f9",
} as const;

export const heroWorld = {
  position: [-2.18, -0.18, 0] as const,
  rotation: [0.16, -0.4, 0.08] as const,
  radius: 0.96,
  orbitRadius: 1.28,
} as const;

export const nodePositions = [
  [-2.7, 0.55, 0.18],
  [-2.05, 1.25, -0.72],
  [-1.95, -0.88, 0.62],
  [-1.05, 0.08, -0.18],
  [-0.15, 1.05, 0.54],
  [-0.05, -1.05, -0.58],
  [0.78, 0.18, 0.24],
  [1.42, 1.08, -0.62],
  [1.55, -0.82, 0.7],
  [2.3, 0.4, -0.2],
  [2.82, 1.12, 0.52],
  [2.9, -0.58, -0.64],
] as const;

export const connectionPairs = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
  [6, 7],
  [6, 8],
  [7, 9],
  [8, 9],
  [9, 10],
  [9, 11],
  [4, 7],
  [5, 8],
] as const;

export const hubNodeIndexes = new Set([3, 6, 9]);
