import React, { useEffect, useState } from "react";

export default function Reveal({ onClaim }) {
  const clues = [
    "Gaming...",
    "PlayStation...",
    "Open world...",
    "Criminal activity...",
    "Cars...",
    "Los Santos...",
  ];
  const [active, setActive] = useState(-1);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timers = [];
    clues.forEach((_, i) => {
      timers.push(setTimeout(() => setActive(i), 700 * (i + 1)));
    });
    // reveal after clues
    timers.push(
      setTimeout(() => setRevealed(true), 700 * (clues.length + 1) + 400),
    );
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  return (
    <div className="p-6 bg-gradient-to-b from-black via-gray-900 to-black text-white rounded-xl shadow text-center">
      <h2 className="text-lg font-bold tracking-wider">
        REWARD DATABASE SEARCHING...
      </h2>
      <div className="mt-4 space-y-2 min-h-[120px]">
        {clues.map((c, i) => (
          <div
            key={i}
            className={`text-sm transition-all ${active >= i ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
          >
            {active >= i ? c : ""}
          </div>
        ))}
      </div>

      {revealed ? (
        <div className="mt-6 p-4 bg-white/95 text-black rounded transform transition-all scale-100">
          <div className="text-2xl font-extrabold">🎮 GRAND THEFT AUTO VI</div>
          <div className="text-sm mt-1">ULTIMATE EDITION</div>
          <div className="mt-2 text-3xl font-extrabold">₹7,499</div>
          <p className="mt-3 text-sm opacity-80">
            You weren't being tested. You were being gifted.
          </p>
          <div className="mt-4">
            <button
              className="w-full py-3 bg-red-600 rounded text-white"
              onClick={onClaim}
            >
              CLAIM ₹7,499
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 text-sm opacity-70">Analyzing clues...</div>
      )}
    </div>
  );
}
