// 一部横スクロール（GSAP の ScrollTrigger）
// .container を pin で画面に止め、止まっている間のスクロール量で .track を横に動かす

gsap.registerPlugin(ScrollTrigger);

const container = document.querySelector('.container');
const track = document.querySelector('.track');

// 横に動かす距離 = 帯の幅 - 画面の幅（スクロールバーを除く）
const getDistance = () => track.scrollWidth - container.clientWidth;

// style.css の横スクロールと同じ条件。合わなくなったら、matchMedia が作ったものを片付ける
gsap
  .matchMedia()
  .add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        // 上端が画面の上端に来たら止め、横に動かす距離だけスクロールする間止めておく
        start: 'top top',
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: true,
        // 画面の大きさが変わったら、距離を測り直す
        invalidateOnRefresh: true,
        // 開始・終了の位置を画面に表示する（確認用）
        markers: true,
      },
    });
  });
