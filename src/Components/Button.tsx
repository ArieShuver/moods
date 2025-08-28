import React from "react";
import type { Mood } from "./MoodeSelector";

type Props = {
  mood: Mood;
  onClick: () => void;
};

export default function MoodButton({ mood, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      style={{
        margin: "0 10px",
        fontSize: "20px",
        padding: "10px 15px",
        cursor: "pointer",
      }}
    >
      {mood.emoji} {mood.text}
    </button>
  );
}
