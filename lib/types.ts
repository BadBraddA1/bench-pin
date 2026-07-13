export type WireColorId =
  | "black"
  | "white"
  | "green"
  | "green_yellow"
  | "red"
  | "blue"
  | "brown"
  | "yellow"
  | "orange"
  | "gray"
  | "bare"
  | "shield"
  | "custom";

export type PinAssignment = {
  pinId: string;
  pinLabel: string;
  function: string;
  wireColorId: WireColorId;
  wireNote?: string;
};

export type ConnectorStandard = {
  id: string;
  name: string;
  family: "edison" | "xlr" | "powercon" | "other";
  shortDescription: string;
  disclaimer: string;
  viewHint: string;
  pins: {
    id: string;
    label: string;
    function: string;
    recommendedColor: WireColorId;
    recommendedNote?: string;
  }[];
};

export type BenchJob = {
  id: string;
  title: string;
  connectorId: string;
  notes: string;
  photoUri?: string;
  assignments: PinAssignment[];
  createdAt: string;
  updatedAt: string;
};

export const WIRE_COLORS: Record<
  WireColorId,
  { label: string; hex: string; text: string }
> = {
  black: { label: "Black", hex: "#1a1a1a", text: "#f5f5f5" },
  white: { label: "White", hex: "#f2f2f2", text: "#111" },
  green: { label: "Green", hex: "#1f8a4c", text: "#fff" },
  green_yellow: { label: "Green/Yellow", hex: "#6bbf2d", text: "#111" },
  red: { label: "Red", hex: "#c0392b", text: "#fff" },
  blue: { label: "Blue", hex: "#2f6fed", text: "#fff" },
  brown: { label: "Brown", hex: "#6b3f1f", text: "#fff" },
  yellow: { label: "Yellow", hex: "#e6c200", text: "#111" },
  orange: { label: "Orange", hex: "#e67e22", text: "#111" },
  gray: { label: "Gray", hex: "#8a8f98", text: "#111" },
  bare: { label: "Bare copper", hex: "#c0a060", text: "#111" },
  shield: { label: "Shield", hex: "#9aa0a8", text: "#111" },
  custom: { label: "Custom", hex: "#5c6570", text: "#fff" },
};
