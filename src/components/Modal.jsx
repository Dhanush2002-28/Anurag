import React from "react";

export default function Modal({ open, title, body, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-70" onClick={onClose} />
      <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-xl p-4 max-w-md w-full shadow-2xl text-left border-2 border-black/5">
        {title && <h3 className="font-bold text-lg neon-glow">{title}</h3>}
        <div className="mt-2 text-sm whitespace-pre-line">{body}</div>
        <div className="mt-4 text-right">
          <button
            className="px-4 py-2 bg-indigo-600 text-white rounded touch-friendly"
            onClick={onClose}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
