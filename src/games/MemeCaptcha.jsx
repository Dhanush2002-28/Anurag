import React, { useState } from "react";
import { memePlaceholders } from "../data/memes";
import Button from "../components/Button";
import { playFaahAndBruh } from "../utils/audio";

export default function MemeCaptcha({ onNext, showModal, playMeme }) {
  const [sel, setSel] = useState([]);
  const toggle = (id) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const submit = () => {
    // always play faah+bruh when submitting captcha
    playFaahAndBruh();
    if (playMeme && Math.random() < 0.7) playMeme();
    const body =
      "Verification complete.\n\nUnfortunately, you appear to be exactly the person we were looking for.";
    if (showModal) showModal("Verification complete.", body, () => onNext());
    else {
      alert(body);
      onNext();
    }
  };

  return (
    <div>
      <h2 className="text-lg font-bold">HUMAN VERIFICATION</h2>
      <p className="text-sm">
        Select all images that accurately represent NAME.
      </p>
      <div className="grid grid-cols-3 gap-2 mt-3">
        {memePlaceholders.map((m) => (
          <div
            key={m.id}
            className={`h-20 bg-gray-200 flex items-center justify-center rounded ${sel.includes(m.id) ? "ring-4 ring-indigo-400" : ""}`}
            onClick={() => toggle(m.id)}
          >
            <div className="text-xs">{m.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Button className="bg-green-500 text-white" onClick={submit}>
          VERIFY
        </Button>
      </div>
    </div>
  );
}
