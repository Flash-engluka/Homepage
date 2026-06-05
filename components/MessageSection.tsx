"use client";

export default function MessageSection() {
  return (
    <section className="fly-in fly-in-delay-4">
      <div className="flex items-center gap-3 mb-6">
        <span className="pixel-heart text-xl">❤</span>
        <h2
          className="text-sm sm:text-base text-green-600 font-bold"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          방문자에게 한마디
        </h2>
      </div>

      <div className="ut-dialog rounded-none p-6 relative">
        {/* 언더테일 캐릭터 아이콘 자리 */}
        <div className="flex gap-4 items-start">
          <div
            className="w-14 h-14 flex-shrink-0 border-2 border-green-400 flex items-center justify-center text-2xl bg-green-50"
            aria-label="Flash 캐릭터"
          >
            ❤
          </div>
          <div>
            <p
              className="text-green-600 text-xs font-bold mb-1"
              style={{ fontFamily: "var(--pixel-font)" }}
            >
              Flash
            </p>
            <p
              className="text-gray-700 text-xs leading-8"
              style={{ fontFamily: "var(--pixel-font)" }}
            >
              내 홈페이지에 와줘서 고마워요!
              <br />
              여기는 내가 좋아하는 것들을
              <br />
              모아놓은 비밀기지예요. 🏠
              <br />
              방명록도 꼭 남겨주세요~!
            </p>
          </div>
        </div>
        {/* 언더테일 스타일 텍스트 커서 */}
        <span
          className="absolute bottom-4 right-5 text-green-400 text-xs blink"
          style={{ fontFamily: "var(--pixel-font)" }}
        >
          ▼
        </span>
      </div>
    </section>
  );
}
