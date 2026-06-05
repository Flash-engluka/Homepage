"use client";

export default function IntroSection() {
  return (
    <section className="fly-in fly-in-delay-1">
      <div className="flex items-center gap-3 mb-6">
        <span className="pixel-heart text-xl">❤</span>
        <h2
          className="text-sm sm:text-base text-green-600 font-bold"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          자기소개
        </h2>
      </div>

      <div className="ut-dialog rounded-none p-6 space-y-4">
        <Row label="이름" value="Flash" />
        <Row label="나이" value="만 11살 (초6)" />
        <Row label="사는 곳" value="김포시" />
        <Row label="꿈" value="게임 개발자 🎮" />
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs leading-8">
      <span
        className="text-green-500 min-w-[80px]"
        style={{ fontFamily: "var(--pixel-font)" }}
      >
        [{label}]
      </span>
      <span className="text-gray-700" style={{ fontFamily: "var(--pixel-font)" }}>
        {value}
      </span>
    </div>
  );
}
