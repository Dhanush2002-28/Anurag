import React, { useEffect, useState } from "react";

const steps = [
  "Finding the responsible adult...",
  "Responsible adult not found.",
  "Locating the friend with money...",
  "Found.",
  "Checking financial stability...",
  "Financial stability: questionable.",
  "Preparing ₹7,499...",
  "This is going to hurt.",
  "Sending financial damage...",
];

export default function PaymentSequence({ onFinish }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setI((s) => {
        if (s >= steps.length) {
          clearInterval(t);
          setTimeout(onFinish, 800);
          return s;
        }
        return s + 1;
      });
    }, 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow text-center">
      <h2 className="text-lg font-bold">TRANSFER SEQUENCE</h2>
      <div className="mt-4 min-h-[120px] flex items-center justify-center">
        <div className="text-sm">{steps[Math.min(i, steps.length - 1)]}</div>
      </div>
      {i > steps.length && (
        <div className="mt-4 text-green-600">TRANSFER SEQUENCE COMPLETE ✓</div>
      )}
    </div>
  );
}
