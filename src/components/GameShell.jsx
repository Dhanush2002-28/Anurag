import React from "react";
export default function GameShell({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 h-[80vh] flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold tracking-wide">{title}</h1>
        <div className="mt-3">{children}</div>
      </div>
    </div>
  );
}
