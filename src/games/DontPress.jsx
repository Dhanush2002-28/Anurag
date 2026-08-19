import React, { useState } from "react";
import Button from "../components/Button";
import { playFaahAndBruh } from "../utils/audio";

export default function DontPress({ onNext, showModal, playMeme }) {
  const [tempt, setTempt] = useState(0);
  const handle = () => {
    setTempt((t) => t + 1);
    // always play faah+bruh
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.9) playMeme();
    const body =
      "Thank you.\n\nWe needed to confirm something.\n\nYou have successfully demonstrated that you cannot follow simple instructions.";
    if (showModal) showModal("Thank you.", body, () => onNext());
    else {
      alert(body);
      onNext();
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-lg font-bold">DO NOT PRESS</h2>
      <p className="mt-2 text-sm">Seriously.\n\nWe mean it.</p>
      <div className="mt-8">
        <button
          onClick={handle}
          className={`px-6 py-4 rounded-lg text-white ${tempt ? "bg-pink-600" : "bg-red-500"}`}
        >
          DO NOT PRESS
        </button>
      </div>
    </div>
  );
}
