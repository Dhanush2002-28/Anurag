import React, { useState } from "react";
import { knowYourself } from "../data/questions";
import Button from "../components/Button";
import { playFaahAndBruh } from "../utils/audio";

export default function KnowYourself({
  name = "NAME",
  onNext,
  showModal,
  playMeme,
}) {
  const [i, setI] = useState(0);
  const answer = () => {
    // always play faah+bruh when answering
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.6) playMeme();
    const body = "Correct.\n\nUnfortunately, you know yourself too well.";
    if (showModal)
      showModal("Correct.", body, () => {
        if (i < knowYourself.length - 1) setI(i + 1);
        else onNext();
      });
    else {
      alert(body);
      if (i < knowYourself.length - 1) setI(i + 1);
      else onNext();
    }
  };

  const q = knowYourself[i];
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold">WHO KNOWS YOU BEST?</h2>
      <p className="text-sm">{q.q.replace(/NAME/g, name)}</p>
      <div className="space-y-2 mt-2">
        {q.options.map((o, idx) => (
          <Button key={idx} className="bg-gray-100" onClick={() => answer()}>
            {o}
          </Button>
        ))}
      </div>
    </div>
  );
}
