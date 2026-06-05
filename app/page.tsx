"use client";

import { useState, useEffect } from "react";
import IntroSection from "@/components/IntroSection";
import HobbySection from "@/components/HobbySection";
import FavoriteSection from "@/components/FavoriteSection";
import MessageSection from "@/components/MessageSection";
import GuestBook from "@/components/GuestBook";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [playingSound, setPlayingSound] = useState(false);

  const handleStart = () => {
    if (playingSound) return;
    setPlayingSound(true);

    // 언더테일 적 대면 효과음 — Web Audio API로 합성
    const ctx = new AudioContext();

    const playTone = (freq: number, start: number, duration: number, type: OscillatorType = "square") => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };

    // 언더테일 배틀 인트로 느낌 시퀀스
    playTone(220, 0, 0.1);
    playTone(330, 0.12, 0.1);
    playTone(440, 0.24, 0.1);
    playTone(550, 0.36, 0.1);
    playTone(660, 0.48, 0.15);
    playTone(880, 0.65, 0.3);
    playTone(440, 0.65, 0.3, "sawtooth");

    setTimeout(() => {
      setStarted(true);
      setTimeout(() => setShowContent(true), 100);
    }, 1100);
  };

  return (
    <main className="min-h-screen bg-white">
      {!started ? (
        /* ── 시작 화면 ── */
        <div className="flex flex-col items-center justify-center min-h-screen px-4 select-none">
          {/* 픽셀 하트 */}
          <div className="pixel-heart text-5xl mb-8">❤</div>

          <h1
            className="text-2xl sm:text-3xl font-bold text-center text-green-500 mb-2 leading-relaxed"
            style={{ fontFamily: "var(--pixel-font)" }}
          >
            Flash&apos;s Dictionary
          </h1>
          <p
            className="text-xs sm:text-sm text-sky-400 text-center mb-12 leading-loose"
            style={{ fontFamily: "var(--pixel-font)" }}
          >
            Flash의 취미사전
          </p>

          {/* 언더테일 대화창 */}
          <div className="ut-dialog rounded-none px-6 py-5 max-w-xs w-full text-center mb-10">
            <p className="text-green-700 text-xs leading-8">
              Flash의 비밀기지에<br />
              오신 걸 환영합니다!
            </p>
          </div>

          <button
            onClick={handleStart}
            disabled={playingSound}
            className="ut-button px-8 py-4 text-green-700 text-xs rounded-none disabled:opacity-50"
          >
            {playingSound ? "로딩 중..." : "▶ 시작하기"}
          </button>

          <p className="text-gray-300 text-xs mt-8" style={{ fontFamily: "var(--pixel-font)" }}>
            <span className="blink">_</span>
          </p>
        </div>
      ) : (
        /* ── 메인 콘텐츠 ── */
        <div className={showContent ? "opacity-100" : "opacity-0"} style={{ transition: "opacity 0.4s" }}>
          {/* 헤더 */}
          <header className="sticky top-0 z-50 bg-white border-b-4 border-green-400 px-4 py-3 flex items-center gap-3">
            <span className="pixel-heart text-lg">❤</span>
            <span
              className="text-green-600 text-xs sm:text-sm font-bold"
              style={{ fontFamily: "var(--pixel-font)" }}
            >
              Flash&apos;s Dictionary
            </span>
          </header>

          {/* 섹션들 — 위에서 아래로 날아오며 등장 */}
          <div className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-12">
            <IntroSection />
            <hr className="ut-divider" />
            <HobbySection />
            <hr className="ut-divider" />
            <FavoriteSection />
            <hr className="ut-divider" />
            <MessageSection />
            <hr className="ut-divider" />
            <GuestBook />
          </div>

          <footer className="text-center py-8 text-gray-300 text-xs" style={{ fontFamily: "var(--pixel-font)" }}>
            © 2026 Flash — made with ❤
          </footer>
        </div>
      )}
    </main>
  );
}
