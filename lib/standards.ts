import type { ConnectorStandard } from "./types";

/**
 * Recommended pinouts for shop bench use.
 * Always verify against local electrical code and the connector manufacturer.
 */
export const STANDARDS: ConnectorStandard[] = [
  {
    id: "nema-5-15",
    name: "Edison (NEMA 5-15)",
    family: "edison",
    shortDescription: "US 120V plug / outlet — hot, neutral, ground.",
    disclaimer:
      "US residential / shop convention. Confirm polarity with a tester before energizing.",
    viewHint: "Looking into the face of a receptacle (outlet).",
    pins: [
      {
        id: "hot",
        label: "X / Hot",
        function: "Line (hot)",
        recommendedColor: "black",
        recommendedNote: "Brass screw on many devices",
      },
      {
        id: "neutral",
        label: "Y / Neutral",
        function: "Neutral",
        recommendedColor: "white",
        recommendedNote: "Silver screw on many devices",
      },
      {
        id: "ground",
        label: "G / Ground",
        function: "Equipment ground",
        recommendedColor: "green",
        recommendedNote: "Green screw",
      },
    ],
  },
  {
    id: "xlr3",
    name: "XLR 3-pin",
    family: "xlr",
    shortDescription: "Balanced audio — shield, hot, cold.",
    disclaimer:
      "AES / common pro-audio pinout. Some vintage gear swaps 2/3 — check the device.",
    viewHint: "Solder-cup side of a cable connector (pins numbered on the insert).",
    pins: [
      {
        id: "1",
        label: "Pin 1",
        function: "Shield / ground",
        recommendedColor: "shield",
        recommendedNote: "Drain / braid",
      },
      {
        id: "2",
        label: "Pin 2",
        function: "Hot (+)",
        recommendedColor: "red",
        recommendedNote: "Or white in some mic cables",
      },
      {
        id: "3",
        label: "Pin 3",
        function: "Cold (−)",
        recommendedColor: "black",
      },
    ],
  },
  {
    id: "powercon-a",
    name: "powerCON (blue / NAC3)",
    family: "powercon",
    shortDescription: "Locking AC connector used on many fixtures & racks.",
    disclaimer:
      "Follow Neutrik / fixture labeling. Color of the shell (blue vs gray) matters for inlet vs outlet.",
    viewHint: "Cable connector insert — pins marked L / N / ⏚.",
    pins: [
      {
        id: "l",
        label: "L",
        function: "Line (hot)",
        recommendedColor: "black",
        recommendedNote: "US shop cable often black",
      },
      {
        id: "n",
        label: "N",
        function: "Neutral",
        recommendedColor: "white",
      },
      {
        id: "e",
        label: "⏚ Ground",
        function: "Earth / ground",
        recommendedColor: "green",
      },
    ],
  },
];

export function getStandard(id: string) {
  return STANDARDS.find((s) => s.id === id) ?? null;
}
