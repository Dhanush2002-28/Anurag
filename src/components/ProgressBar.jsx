import React from "react";
export default function ProgressBar({ value = 0 }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
      <div style={{ width: `${value}%` }} className="h-2 bg-indigo-500" />
    </div>
  );
}
