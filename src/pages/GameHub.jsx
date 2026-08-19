import React, { useState } from "react";
import GameShell from "../components/GameShell";
import ImportantQuestion from "../games/ImportantQuestion";
import LifeDecision from "../games/LifeDecision";
import DontPress from "../games/DontPress";
import RandomGenerator from "../games/RandomGenerator";
import KnowYourself from "../games/KnowYourself";
import MemeCaptcha from "../games/MemeCaptcha";
import GetawayGame from "../games/GetawayGame";

export default function GameHub({
  onDone,
  name,
  setStage,
  showModal,
  playMeme,
}) {
  const games = [
    { id: "imp", comp: <ImportantQuestion onNext={() => {}} /> },
    { id: "life", comp: <LifeDecision onNext={() => {}} /> },
    { id: "dont", comp: <DontPress onNext={() => {}} /> },
    { id: "rand", comp: <RandomGenerator onNext={() => {}} /> },
    { id: "know", comp: <KnowYourself name={name} onNext={() => {}} /> },
    { id: "meme", comp: <MemeCaptcha onNext={() => {}} /> },
    { id: "get", comp: <GetawayGame onComplete={() => {}} /> },
  ];

  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < games.length - 1) setIndex(index + 1);
    else onDone();
  };

  return (
    <GameShell
      title={`${index + 1}/${games.length} — ${["Start", "Chaos", "Temptation", "Vision", "Intimacy", "Captcha", "The Getaway"][index]}`}
    >
      <div className="mt-4 h-[60vh] overflow-hidden">
        {React.cloneElement(games[index].comp, {
          onNext: next,
          name,
          setStage,
          showModal,
          playMeme,
        })}
      </div>
    </GameShell>
  );
}
