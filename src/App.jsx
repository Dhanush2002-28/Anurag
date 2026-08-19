import React, { useState, useEffect } from "react";
import Welcome from "./pages/Welcome";
import GameHub from "./pages/GameHub";
import ErrorBoundary from "./components/ErrorBoundary";
import Vault from "./pages/Vault";
import Reveal from "./pages/Reveal";
import PaymentSequence from "./pages/PaymentSequence";
import Modal from "./components/Modal";
import {
  startBackground,
  stopBackground,
  playMemeSound,
  playCheer,
  stopCheer,
} from "./utils/audio";

export default function App() {
  const [stage, setStage] = useState("welcome");
  const [progress, setProgress] = useState(0);
  const [name, setName] = useState("Anurag");
  const [modal, setModal] = useState({ open: false, title: "", body: "" });

  useEffect(() => {
    if (stage === "hub") startBackground();
    else stopBackground();
  }, [stage]);

  const showModal = (title, body, cb) => {
    setModal({ open: true, title, body, cb });
  };

  const closeModal = () => {
    if (modal.cb) modal.cb();
    setModal({ open: false, title: "", body: "" });
  };

  const advance = (next) => {
    setProgress((p) => Math.min(100, p + 14));
    setStage(next);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container-mobile w-full">
        {stage === "welcome" && (
          <Welcome
            onContinue={() => advance("hub")}
            setName={setName}
            showModal={showModal}
          />
        )}
        {stage === "hub" && (
          <ErrorBoundary>
            <GameHub
              onDone={() => setStage("vault")}
              name={name}
              setStage={setStage}
              showModal={showModal}
              playMeme={() => playMemeSound()}
            />
          </ErrorBoundary>
        )}
        {stage === "vault" && <Vault onOpen={() => setStage("reveal")} />}
        {stage === "reveal" && <Reveal onClaim={() => setStage("payment")} />}
        {stage === "payment" && (
          <PaymentSequence onFinish={() => setStage("final")} />
        )}
        {stage === "final" && (
          <div className="p-6 bg-white rounded-xl shadow-lg text-center relative overflow-hidden">
            <h2 className="text-2xl font-bold">CONGRATULATIONS, {name}</h2>
            <p className="mt-3">
              You have successfully completed the most expensive friendship
              test.
            </p>
            <div className="mt-6">
              <button
                id="accept-gift"
                className="px-5 py-3 bg-green-600 text-white rounded-lg"
                onClick={() => {
                  // start celebration: play cheering, disco overlay
                  playCheer();
                  setModal({
                    open: true,
                    title: "YOU WON!",
                    body: "🎉 You won the GTA VI Ultimate Edition! Prepare for chaos.",
                    cb: () => {
                      stopCheer();
                    },
                  });
                  // add a temporary celebration overlay element
                  const el = document.createElement("div");
                  el.id = "celebration-overlay";
                  el.style.position = "fixed";
                  el.style.left = 0;
                  el.style.top = 0;
                  el.style.width = "100%";
                  el.style.height = "100%";
                  el.style.pointerEvents = "none";
                  el.style.zIndex = 9999;
                  el.innerHTML = `
                    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
                      <div id='disco' style="position:absolute;inset:0;background:radial-gradient(circle at 20% 20%, rgba(255,0,150,0.12), transparent 10%), radial-gradient(circle at 80% 80%, rgba(0,200,255,0.12), transparent 10%);"></div>
                    </div>
                  `;
                  document.body.appendChild(el);
                  // spawn balloons
                  for (let i = 0; i < 20; i++) {
                    const b = document.createElement("div");
                    b.className = "celebration-balloon";
                    b.style.position = "fixed";
                    b.style.left = Math.random() * 90 + "%";
                    b.style.top = 80 + Math.random() * 20 + "%";
                    b.style.width = "36px";
                    b.style.height = "48px";
                    b.style.borderRadius = "50% 50% 50% 50%";
                    b.style.background = [
                      "#ff4d4f",
                      "#ff7a45",
                      "#ffd666",
                      "#73d13d",
                      "#36cfc9",
                      "#597ef7",
                    ][Math.floor(Math.random() * 6)];
                    b.style.opacity = 0.95;
                    b.style.transform = "translateY(0)";
                    b.style.transition = "transform 6s linear, opacity 1s ease";
                    document.body.appendChild(b);
                    setTimeout(
                      () => {
                        b.style.transform = "translateY(-120vh)";
                      },
                      200 + i * 200,
                    );
                    setTimeout(
                      () => {
                        b.remove();
                      },
                      8000 + i * 200,
                    );
                  }
                  // remove overlay after 10s
                  setTimeout(() => {
                    const o = document.getElementById("celebration-overlay");
                    if (o) o.remove();
                    stopCheer();
                  }, 10000);
                }}
              >
                ACCEPT THE GIFT
              </button>
            </div>
          </div>
        )}
      </div>
      <Modal
        open={modal.open}
        title={modal.title}
        body={modal.body}
        onClose={closeModal}
      />
    </div>
  );
}
