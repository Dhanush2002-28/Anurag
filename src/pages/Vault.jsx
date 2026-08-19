import React, { useState } from "react";

export default function Vault({ onOpen }) {
  const [locked, setLocked] = useState(true);
  return (
    <div className="p-6 bg-gradient-to-b from-gray-900 to-black text-white rounded-xl shadow text-center">
      <h1 className="text-2xl font-bold">FINAL SCORE</h1>
      <p className="mt-4 text-4xl font-extrabold">7,499</p>
      <p className="mt-2 text-sm opacity-80">
        You've completed all available tests. Your final score has been
        calculated.
      </p>
      <div className="mt-6">
        <button
          className="w-full py-4 bg-yellow-400 text-black rounded-lg"
          onClick={() => {
            setLocked(false);
            onOpen();
          }}
        >
          OPEN THE VAULT
        </button>
      </div>
    </div>
  );
}
