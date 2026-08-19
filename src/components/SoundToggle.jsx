import React from "react";
export default function SoundToggle({ soundOn, setSoundOn }) {
  return (
    <button
      onClick={() => setSoundOn(!soundOn)}
      className="px-3 py-2 bg-gray-100 rounded"
    >
      {soundOn ? "Sound: ON" : "Sound: OFF"}
    </button>
  );
}
