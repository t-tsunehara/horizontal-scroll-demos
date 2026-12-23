// 一部横スクロール（GSAP の ScrollTrigger）
// 区間を pin で画面に止め、止まっている間のスクロール量で帯を横に動かす（scrub）。
// スクロールするのは文書なので、pin は既定の position: fixed で止める

gsap.registerPlugin(ScrollTrigger);

// スマホでアドレスバーが出入りしただけ（高さだけの変化）では測り直さない。
// 測り直すと、スクロールの途中で開始・終了の位置が変わり、帯が跳ねるため
ScrollTrigger.config({ ignoreMobileResize: true });

const section = document.querySelector('.hscroll');
const track = document.querySelector('.hscroll__track');

// 横に動かす距離 = 帯の幅 - 区間の幅（スクロールバーを除いた幅）
const getDistance = () => Math.max(0, track.scrollWidth - section.clientWidth);

const mm = gsap.matchMedia();

// style.css の横スクロールと同じ条件。合わなくなったら（回転・reduced-motion）、
// matchMedia が中で作ったもの（pin-spacer を含む）を片付ける
mm.add(
  '(orientation: landscape) and (prefers-reduced-motion: no-preference)',
  () => {
    gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        // 区間の上端が画面の上端に来てから、横に動かす距離だけスクロールする間、区間を止める。
        // 縦 1px のスクロールで横に 1px 進む
        start: 'top top',
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: true,
        // 画面の大きさが変わったら、距離を測り直す
        invalidateOnRefresh: true,
      },
    });
  },
);
