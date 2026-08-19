import React, { useEffect, useRef, useState } from "react";
import { playFaahAndBruh } from "../utils/audio";

export default function GetawayGame({
  onComplete,
  onNext,
  showModal,
  playMeme,
}) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(true);
  const initialTime = Math.random() < 0.25 ? 30 : 50;
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const timeRef = useRef(timeLeft);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // if reduced, notify player once
    if (initialTime === 30) {
      playFaahAndBruh();
      if (showModal) showModal("Plot Twist", "Timer reduced to 30 seconds!");
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = window.devicePixelRatio || 1;
    function resize() {
      const cssW = canvas.offsetWidth;
      const cssH = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(cssW * DPR));
      canvas.height = Math.max(1, Math.floor(cssH * DPR));
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      return [cssW, cssH];
    }

    let [w, h] = resize();
    const onResize = () => {
      const wh = resize();
      w = wh[0];
      h = wh[1];
    };
    window.addEventListener("resize", onResize);

    const car = { x: w / 2, y: h - 60, w: 28, h: 44, angle: 0 };
    const bullets = [];
    const police = [];
    const pickups = [];
    let lastPickup = 0;
    let moveDir = 0; // -1 left, 1 right
    let dragging = false;
    let lastPol = 0;
    let runningLoop = true;

    function spawnPolice() {
      police.push({
        x: Math.random() * (w - 30) + 15,
        y: -40,
        speed: 0.6 + Math.random() * 0.9,
      });
    }

    function spawnPickup() {
      pickups.push({ x: Math.random() * (w - 24) + 12, y: -20, r: 8 });
    }

    function update() {
      if (!runningLoop) return;
      ctx.clearRect(0, 0, w, h);
      // road
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, w, h);

      // neon city background (simplified)
      // disco lights (pulsing colored circles)
      const now = Date.now() / 200;
      for (let i = 0; i < 5; i++) {
        const cx = (i + 1) * (w / 6);
        const cy = 40 + Math.sin(now + i) * 20;
        const r = 18 + Math.abs(Math.sin(now * (0.8 + i * 0.2))) * 22;
        const hue = (i * 70 + now * 20) % 360;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${hue}, 80%, 60%, 0.08)`;
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 6; i++) {
        const bw = 30 + i * 10;
        const bx = (i * w) / 6 + 10;
        const bh = 40 + ((i * 20) % 80);
        ctx.fillStyle = `rgba(20,20,30,${0.6 - i * 0.06})`;
        ctx.fillRect(bx, h - bh - 80, bw, bh);
        // neon windows
        ctx.fillStyle = `rgba(${50 + i * 30},${100 + i * 10},${200 - i * 20},0.9)`;
        for (let y = h - bh - 72; y < h - 36; y += 12) {
          ctx.fillRect(bx + 4, y, 6, 6);
          ctx.fillRect(bx + 14, y, 6, 6);
        }
      }

      // car (with glow)
      ctx.save();
      ctx.shadowColor = "rgba(14,165,164,0.9)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#0ea5a4";
      ctx.fillRect(car.x - car.w / 2, car.y - car.h / 2, car.w, car.h);
      ctx.restore();

      // police
      ctx.fillStyle = "#ef4444";
      for (let i = police.length - 1; i >= 0; i--) {
        const p = police[i];
        p.y += p.speed;
        ctx.fillRect(p.x - 12, p.y - 20, 24, 40);
        // collision with car
        if (Math.abs(p.x - car.x) < 20 && Math.abs(p.y - car.y) < 30) {
          // minor crash effect: reduce score slightly and remove this police temporarily
          setScore((s) => Math.max(0, s - 2));
          p.y = h + 200;
        }
        if (p.y > h + 40) {
          p.y = -60;
          p.x = Math.random() * (w - 30) + 15;
        }
      }

      // pickups
      ctx.fillStyle = "#facc15";
      for (let i = pickups.length - 1; i >= 0; i--) {
        const pu = pickups[i];
        pu.y += 1.2;
        ctx.beginPath();
        ctx.arc(pu.x, pu.y, pu.r, 0, Math.PI * 2);
        ctx.fill();
        // collision
        if (Math.abs(pu.x - car.x) < 20 && Math.abs(pu.y - car.y) < 20) {
          setScore((s) => s + 10);
          pickups.splice(i, 1);
        }
        if (pu.y > h + 20) pickups.splice(i, 1);
      }

      // timer (use ref to avoid stale closure)
      ctx.fillStyle = "white";
      ctx.font = "16px sans-serif";
      ctx.fillText(`Time: ${timeRef.current}s`, 8, 20);

      lastPol += 16;
      if (lastPol > 2400) {
        spawnPolice();
        lastPol = 0;
      }
      lastPickup += 16;
      if (lastPickup > 600) {
        spawnPickup();
        lastPickup = 0;
      }

      // simple movement integration
      if (moveDir) {
        car.x += moveDir * 3;
      }
      // keep inside
      car.x = Math.max(car.w / 2 + 6, Math.min(w - car.w / 2 - 6, car.x));

      requestAnimationFrame(update);
    }

    const intv = setInterval(() => {
      setTimeLeft((t) => {
        const next = t - 1;
        timeRef.current = next;
        if (t <= 1) {
          setRunning(false);
          runningLoop = false;
          clearInterval(intv);
          const cb = onNext || onComplete;
          cb && cb();
          const message =
            "Respect +100\nDriving ability: Questionable\nCriminal instincts: Surprisingly good";
          if (playMeme) playMeme();
          if (showModal) showModal("MISSION PASSED", message);
          else alert(`MISSION PASSED\n\n${message}`);
        }
        return next;
      });
    }, 1000);

    update();

    // pointer controls
    const onPointerDown = (e) => {
      dragging = true;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      car.x = x;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      car.x = x;
    };
    const onPointerUp = () => {
      dragging = false;
      moveDir = 0;
    };
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // left/right buttons via DOM (delegated handlers)
    const controlsWrapper = canvas.parentElement.nextElementSibling;
    const leftBtn = controlsWrapper.querySelector("button:nth-child(1)");
    const rightBtn = controlsWrapper.querySelector("button:nth-child(2)");
    const startLeft = () => {
      moveDir = -1;
    };
    const startRight = () => {
      moveDir = 1;
    };
    const stopMove = () => {
      moveDir = 0;
    };
    leftBtn.addEventListener("pointerdown", startLeft);
    rightBtn.addEventListener("pointerdown", startRight);
    leftBtn.addEventListener("pointerup", stopMove);
    rightBtn.addEventListener("pointerup", stopMove);
    leftBtn.addEventListener("pointerleave", stopMove);
    rightBtn.addEventListener("pointerleave", stopMove);
    return () => {
      runningLoop = false;
      clearInterval(intv);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      leftBtn.removeEventListener("pointerdown", startLeft);
      rightBtn.removeEventListener("pointerdown", startRight);
      leftBtn.removeEventListener("pointerup", stopMove);
      rightBtn.removeEventListener("pointerup", stopMove);
      leftBtn.removeEventListener("pointerleave", stopMove);
      rightBtn.removeEventListener("pointerleave", stopMove);
    };
  }, []);

  return (
    <div className="relative h-full">
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full h-72 rounded bg-black block"
        />
        <div className="absolute left-3 top-3 bg-black/40 text-white px-3 py-1 rounded text-xs">
          Score: {score}
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button className="flex-1 py-3 bg-gray-800 text-white rounded">
          ◀
        </button>
        <button className="flex-1 py-3 bg-gray-800 text-white rounded">
          ▶
        </button>
      </div>
    </div>
  );
}
