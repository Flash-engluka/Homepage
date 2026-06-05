"use client";

import { useState } from "react";

interface Entry {
  id: number;
  name: string;
  message: string;
  date: string;
}

const INITIAL_ENTRIES: Entry[] = [
  { id: 1, name: "Flash", message: "내 홈페이지 완성! 앞으로 잘 부탁해요 ❤", date: "2026-06-05" },
];

export default function GuestBook() {
  const [entries, setEntries] = useState<Entry[]>(INITIAL_ENTRIES);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const today = new Date().toISOString().slice(0, 10);
    setEntries((prev) => [
      { id: Date.now(), name: name.trim(), message: message.trim(), date: today },
      ...prev,
    ]);
    setName("");
    setMessage("");

    // 언더테일 세이브 효과음
    playSaveSound();

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <section className="fly-in fly-in-delay-5 pb-4">
      <div className="flex items-center gap-3 mb-6">
        <span className="pixel-heart text-xl">❤</span>
        <h2
          className="text-sm sm:text-base text-green-600 font-bold"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          방명록
        </h2>
      </div>

      {/* 입력 폼 */}
      <form onSubmit={handleSubmit} className="ut-dialog rounded-none p-5 mb-6 space-y-4">
        <div className="flex flex-col gap-1">
          <label
            className="text-green-600 text-xs"
            style={{ fontFamily: "var(--pixel-font)" }}
          >
            이름
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            placeholder="닉네임을 입력하세요"
            className="border-2 border-green-300 px-3 py-2 text-xs focus:outline-none focus:border-green-500 bg-white w-full"
            style={{ fontFamily: "var(--pixel-font)" }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label
            className="text-green-600 text-xs"
            style={{ fontFamily: "var(--pixel-font)" }}
          >
            메시지
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={100}
            rows={3}
            placeholder="Flash에게 한마디 남겨주세요!"
            className="border-2 border-green-300 px-3 py-2 text-xs focus:outline-none focus:border-green-500 bg-white resize-none w-full"
            style={{ fontFamily: "var(--pixel-font)" }}
          />
        </div>
        <button
          type="submit"
          className="ut-button px-5 py-3 text-green-700 text-xs w-full"
        >
          {submitted ? "★ 저장되었습니다! ★" : "▶ 남기기"}
        </button>
      </form>

      {/* 목록 */}
      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="ut-dialog rounded-none p-4 bg-green-50"
          >
            <div className="flex justify-between items-center mb-1">
              <span
                className="text-green-600 text-xs font-bold"
                style={{ fontFamily: "var(--pixel-font)" }}
              >
                ❤ {entry.name}
              </span>
              <span
                className="text-gray-300 text-xs"
                style={{ fontFamily: "var(--pixel-font)" }}
              >
                {entry.date}
              </span>
            </div>
            <p
              className="text-gray-700 text-xs leading-7"
              style={{ fontFamily: "var(--pixel-font)" }}
            >
              {entry.message}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function playSaveSound() {
  try {
    const ctx = new AudioContext();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.09);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.09);
    });
  } catch {
    // AudioContext 미지원 환경 무시
  }
}
