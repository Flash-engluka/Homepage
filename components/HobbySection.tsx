"use client";

const hobbies = [
  {
    icon: "⛏",
    title: "마인크래프트",
    desc: "블록으로 세상을 만드는 게임! 건축도 좋고 서바이벌도 좋아요.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: "❤",
    title: "언더테일",
    desc: "싸우지 않고 모두를 살릴 수 있는 RPG. 음악이 정말 최고예요!",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: "⚽",
    title: "축구",
    desc: "뛰는 게 좋아요. 드리블하다가 골 넣으면 너무 짜릿해요!",
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: "➕",
    title: "수학",
    desc: "문제 풀 때 딱 맞으면 기분이 진짜 좋아요. 논리적인 게 재밌어요.",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: "👶",
    title: "아기랑 놀기",
    desc: "아기가 웃을 때 진짜 귀여워요. 같이 놀면 시간이 빨리 가요.",
    color: "text-sky-400",
    bg: "bg-sky-50",
  },
];

export default function HobbySection() {
  return (
    <section className="fly-in fly-in-delay-2">
      <div className="flex items-center gap-3 mb-6">
        <span className="pixel-heart text-xl">❤</span>
        <h2
          className="text-sm sm:text-base text-green-600 font-bold"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          취미 소개
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {hobbies.map((h) => (
          <div
            key={h.title}
            className={`ut-dialog rounded-none p-4 ${h.bg} hover:scale-[1.02] transition-transform`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{h.icon}</span>
              <span
                className={`text-xs font-bold ${h.color}`}
                style={{ fontFamily: "var(--pixel-font)" }}
              >
                {h.title}
              </span>
            </div>
            <p
              className="text-gray-600 text-xs leading-7"
              style={{ fontFamily: "var(--pixel-font)" }}
            >
              {h.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
