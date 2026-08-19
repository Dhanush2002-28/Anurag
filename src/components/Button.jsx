import React from "react";
export default function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`w-full py-4 rounded-lg text-sm font-semibold ${className}`}
    >
      {children}
    </button>
  );
}
