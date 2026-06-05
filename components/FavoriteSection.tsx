"use client";

const favorites = [
  "마인크래프트",
  "언더테일",
  "축구",
  "수학",
  "아기랑 놀기",
  "게임 개발",
  "초록색",
  "하늘색",
  "픽셀 아트",
];

export default function FavoriteSection() {
  return (
    <section className="fly-in fly-in-delay-3">
      <div className="flex items-center gap-3 mb-6">
        <span className="pixel-heart text-xl">❤</span>
        <h2
          className="text-sm sm:text-base text-green-600 font-bold"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          좋아하는 것 목록
        </h2>
      </div>

      <div className="ut-dialog rounded-none p-6">
        <div className="flex flex-wrap gap-3">
          {favorites.map((item, i) => (
            <span
              key={item}
              className="ut-button px-3 py-2 text-green-700 text-xs inline-block"
              style={{
                fontFamily: "var(--pixel-font)",
                animationDelay: `${i * 0.07}s`,
              }}
            >
              ★ {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
