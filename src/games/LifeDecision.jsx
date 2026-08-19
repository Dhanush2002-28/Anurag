import React from "react";
import { lifeDecision } from "../data/questions";
import Button from "../components/Button";
import { playFaahAndBruh } from "../utils/audio";

export default function LifeDecision({ onNext, showModal, playMeme }) {
  const choose = (o) => {
    // always play faah+bruh after answering
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.7) playMeme();
    const body = `Decision recorded.\n\nYour answer will have absolutely no effect on anything.\n\nWe just wanted to know.\n\nActually, it says a lot.`;
    if (showModal) showModal("Decision recorded.", body, () => onNext());
    else {
      alert(body);
      onNext();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">{lifeDecision.title}</h2>
      <p className="whitespace-pre-line text-sm">{lifeDecision.text}</p>
      <div className="space-y-2 mt-2">
        {lifeDecision.options.map((o, i) => (
          <Button key={i} className="bg-gray-100" onClick={() => choose(o)}>
            {String.fromCharCode(65 + i)}. {o}
          </Button>
        ))}
      </div>
    </div>
  );
}
