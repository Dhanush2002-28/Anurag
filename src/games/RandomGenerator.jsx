import React, { useState } from "react";
import { predictions } from "../data/predictions";
import Button from "../components/Button";
import { playFaahAndBruh } from "../utils/audio";

export default function RandomGenerator({ onNext, showModal, playMeme }) {
  const [count, setCount] = useState(0);
  const [last, setLast] = useState("");
  const generate = () => {
    if (count >= 5) {
      const final =
        "The machine has seen enough.\n\nOne final prediction:\n\nSomething worth ₹7,499 is coming your way.\n\n...\n\nDon't ask questions.";
      // always play faah+bruh after final
      playFaahAndBruh();
      if (playMeme && Math.random() < 0.6) playMeme();
      if (showModal)
        showModal("ENOUGH.", final, () => setTimeout(onNext, 1000));
      else {
        setLast(final);
        setTimeout(onNext, 1400);
      }
      return;
    }
    const pick = predictions[Math.floor(Math.random() * predictions.length)];
    setLast(pick);
    setCount(count + 1);
    // play faah+bruh after each generated prediction
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.45) playMeme();
  };

  return (
    <div className="text-center space-y-4">
      <h2 className="text-lg font-bold">100% LEGITIMATE RANDOM GENERATOR</h2>
      <p className="text-sm">
        Press the button to discover what happens to you next.
      </p>
      <div className="mt-4 min-h-[80px]">
        {last && <div className="whitespace-pre-line">{last}</div>}
      </div>
      <Button className="bg-indigo-500 text-white" onClick={generate}>
        GENERATE
      </Button>
    </div>
  );
}
