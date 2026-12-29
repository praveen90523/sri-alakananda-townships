export const plots = Array.from({ length: 69 }, (_, i) => ({
  id: i + 1,
  x:
    Math.sign((i % 10) - 4.5) *
    (10 + 10 * Math.floor(Math.abs((i % 10) - 4.5))),
  z: 54 - 18 * Math.floor(i / 10),
}));
export const projectPath =
  "/projects/visakhapatnam/sri-lakshmi-narasimha-nagar";
export const views = [
  "Explore",
  "Master plan",
  "Overhead",
  "Entrance",
  "Boulevard",
  "Garden",
  "Surroundings",
] as const;
export type View = (typeof views)[number];
export type Options = {
  light: number;
  view: View | null;
  selected: number;
  quality: number;
  reset: number;
  progress: { current: number };
  pick: (id: number) => void;
  ready: () => void;
  fail: () => void;
  slow: () => void;
};
