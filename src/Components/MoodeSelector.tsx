import React, { useState } from "react";
import MoodButton from "./Button";

export type Mood = {
  text: string;
  emoji: string;
};

const moods: Mood[] = [
  { text: "Neutral", emoji: "😐" },
  { text: "Happy", emoji: "😄" },
  { text: "Sad", emoji: "😢" },
  { text: "Angry", emoji: "😡" },
];

type MoodCount = {
  [key: string]: number;
};

export default function MoodSelector() {
  const [currentMood, setCurrentMood] = useState<Mood>(moods[0]);
  const [history, setHistory] = useState<Mood[]>([]);
  const [count, setCount] = useState<MoodCount>({
    Happy: 0,
    Sad: 0,
    Angry: 0,
  });

  const handleMoodChange = (mood: Mood) => {
    setCurrentMood(mood);
    setHistory((prev) => [mood, ...prev].slice(0, 3));
    setCount((prev) => ({
      ...prev,
      [mood.text]: (prev[mood.text] || 0) + 1,
    }));
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>
        {currentMood.emoji} {currentMood.text}
      </h1>

      <div style={{ margin: "20px 0" }}>
        {moods.slice(1).map((mood) => (
          <MoodButton
            key={mood.text}
            mood={mood}
            onClick={() => handleMoodChange(mood)}
          />
        ))}
      </div>

      <div>
        <h1>History</h1>
        {history.length === 0 ? (
          <p>No previous moods</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {history.map((mood, index) => (
              <li key={index}>
                {mood.emoji} {mood.text}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h4>Counter</h4>
        {Object.entries(count).map(([moodName, num]) => (
          <p key={moodName}>
            {moodName}: {num}
          </p>
        ))}
      </div>

      <div className="button">
        <button onClick={() => { setCount({ Happy: 0, Sad: 0, Angry: 0 }); setCurrentMood(moods[0]); setHistory([]); }}>
          Reset
        </button>
      </div>
    </div>
  );
}
