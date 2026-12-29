export const chapters = [
  ["Aero Connect", "A residential layout at Kopperla, near Bhogapuram."],
  ["The entrance", "Approach the proposed gateway from the central avenue."],
  ["Along the avenue", "Follow the road through the heart of the model."],
  ["At home", "See how a villa could sit within the landscape."],
  ["Under the palms", "Explore the planting along the avenue."],
  ["The layout", "Choose a model plot to see its position."],
  ["Golden hour", "See the roofs and gardens in the evening light."],
  ["After dark", "Follow the lights back to the gateway."],
  ["Visit Aero Connect", "Meet the team and see the site in person."],
];
export const visit = "/contact#site-visit";
export const project = "/projects/vizianagaram/aero-connect";
export const modes = ["Sunrise", "Daylight", "Sunset", "Night"];
export const quality = ["Mobile", "Balanced", "High", "Ultra"];
export type Options = {
  active: boolean;
  manual: boolean;
  reduce: boolean;
  level: number;
  light: number;
  plot: number;
  reset: number;
  progress: { current: number };
  ready: (names: string[]) => void;
  pick: (n: number) => void;
  slow: () => void;
  fail: () => void;
};
