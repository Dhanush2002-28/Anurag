import React from "react";
import Button from "../components/Button";
import { playSound } from "../utils/audio";

export default function Welcome({ onContinue, setName, showModal }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow text-center">
      <h1 className="text-3xl font-extrabold">IMPORTANT</h1>
      <p className="mt-4 text-sm">Please do not overthink this.</p>
      <div className="mt-6">
        <Button
          className="bg-black text-white"
          onClick={() => {
            const entered = prompt("What should we call you?") || "";
            try {
              playSound("/sfx/bruhh.mp3");
            } catch (e) {}
            // force the name to Anurag everywhere, but acknowledge the input
            setName("Anurag");
            const body = `Bruh. You entered: ${entered || "nothing"}\n\nWe'll still call you Anurag.`;
            if (showModal) showModal("Bruh.", body, onContinue);
            else {
              alert(body);
              onContinue();
            }
          }}
        >
          CONTINUE
        </Button>
      </div>
    </div>
  );
}
