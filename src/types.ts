export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number;
  coverUrl: string;
}

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Point {
  x: number;
  y: number;
}

export const TRACKS: Track[] = [
  {
    id: "1",
    title: "Neon Pulse",
    artist: "Synthwave AI",
    duration: 184,
    coverUrl: "https://picsum.photos/seed/neon1/400/400?blur=1",
  },
  {
    id: "2",
    title: "Cyber City Rain",
    artist: "LoFi Gemini",
    duration: 215,
    coverUrl: "https://picsum.photos/seed/cyber2/400/400?blur=1",
  },
  {
    id: "3",
    title: "Glitch Reality",
    artist: "Techno Cortex",
    duration: 156,
    coverUrl: "https://picsum.photos/seed/glitch3/400/400?blur=1",
  },
];
