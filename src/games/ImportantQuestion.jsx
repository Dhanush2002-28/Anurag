import React from "react";
import { importantQuestion } from "../data/questions";
import Button from "../components/Button";

import { playFaahAndBruh } from "../utils/audio";

export default function ImportantQuestion({ onNext, showModal, playMeme }) {
  const choose = (opt) => {
    // always play both faah and bruh after answering
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.7) playMeme();
    if (showModal)
      showModal("Wrong.", "We just wanted to know how paranoid you are.", () =>
        onNext(),
      );
    else {
      alert("Wrong.\n\nWe just wanted to know how paranoid you are.");
      onNext();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">{importantQuestion.title}</h2>
      <p className="whitespace-pre-line text-sm">
        {importantQuestion.question}
      </p>
      <div className="space-y-2 mt-2">
        {importantQuestion.options.map((o, i) => (
          <Button key={i} className="bg-gray-100" onClick={() => choose(o)}>
            {String.fromCharCode(65 + i)}. {o}
          </Button>
        ))}
      </div>
    </div>
  );
}
