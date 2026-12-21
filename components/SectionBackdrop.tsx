import Image from "next/image";

/**
 * 섹터 하나에만 공용 배경 사진을 다시 깔아, 밝은 결이 오는 쪽을 섹터별로 정한다.
 *
 * 홈의 S2~키비주얼은 배경 사진 한 장을 공유한다(app/page.tsx). 한 장이라
 * 스크롤이 한 흐름으로 이어지는 대신, 밝은 결이 어느 섹터의 어느 쪽에
 * 걸리는지는 정할 수 없다 — 아주 긴 상자에 cover 로 깔린 결과일 뿐이다.
 * 이 컴포넌트는 그 구간만 같은 사진으로 다시 덮어, 그 섹터의 상자 기준으로
 * 다시 cover 하고 좌우를 정한다.
 *
 * ⚠️ 사진과 스크림을 한 덩어리로 묶고 마스크는 덩어리에 건다. 사진에만 걸면
 *    스크림이 혼자 남아 섹터 위아래 끝이 거뭇하게 뜬다.
 * ⚠️ 위·아래 22% 는 투명으로 흘려보낸다. 그냥 얹으면 섹터 경계에서 사진이 뚝
 *    끊겨 가로선이 보인다.
 * ⚠️ 스크림 농도는 공용 배경의 것(bg-ink-950/55)과 같아야 한다. 다르면 두
 *    사진이 겹쳐 지나가는 자리에서 밝기가 계단처럼 바뀐다. 공용 배경 쪽을
 *    바꾸면 여기도 같이 바꿀 것.
 * ⚠️ 배경색은 칠하지 않는다 — 칠하면 그 구간에서 공용 배경이 통째로 막힌다.
 * ⚠️ 두는 자리는 섹션의 첫 자식. 뒤(-z-10)로 보내지만 DOM 순서상 공용 배경보다
 *    나중이어야 그 위에 덮인다.
 * ⚠️ 마스크 클래스는 문자열로 이어 붙이지 말 것. Tailwind 는 소스에 그대로 적힌
 *    글자만 찾아 CSS 를 만들기 때문에, 변수로 조립하면 규칙 자체가 생기지 않는다.
 */
export function SectionBackdrop({ light }: { light: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)]"
    >
      {/* 원본은 밝은 결이 왼쪽이다. 오른쪽으로 보내려면 좌우를 뒤집는다 */}
      <Image
        src="/company/section-bg.jpg"
        alt=""
        fill
        quality={88}
        sizes="100vw"
        className={`object-cover ${light === "right" ? "-scale-x-100" : ""}`}
      />
      <div className="absolute inset-0 bg-ink-950/55" />
    </div>
  );
}
