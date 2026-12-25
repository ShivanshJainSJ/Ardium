import React, { useEffect, useState } from 'react';

let hasPlayedInitialLoad = false;

export function shouldPlayPreloader(): boolean {
  return !hasPlayedInitialLoad;
}

export default function Preloader() {
  const [visible, setVisible] = useState(() => !hasPlayedInitialLoad);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    hasPlayedInitialLoad = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 1350);
    const doneTimer = window.setTimeout(() => setVisible(false), 1750);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`preloader${exiting ? ' preloader-exit' : ''}`}
      role="status"
      aria-label="Loading Ardium"
    >
      <div className="preloader-lockup">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="405 320 285 285"
          width="92"
          height="92"
          fill="none"
          className="preloader-svg"
        >
          <defs>
            <mask id="ardiumSweepMask" maskUnits="userSpaceOnUse" x="405" y="320" width="285" height="285">
              <path
                pathLength={100}
                d="M 626 514 C 605 526, 574 522, 576 505 C 578 538, 608 564, 638 552 C 666 540, 668 502, 650 472 L 585 376 C 565 352, 530 352, 510 378 L 445 485 C 428 516, 444 558, 482 558 C 496 558, 506 542, 518 522 C 542 482, 568 460, 602 458"
                stroke="#FFFFFF"
                strokeWidth="46"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="100"
                strokeDashoffset="100"
                className="ardium-sweep-mask-path"
              />
            </mask>
          </defs>
          <path
            d="M551.11 531.5C556.16 520.58 565.05 509.97 575.5 503.89C576.83 510.37 575.63 516.74 578.36 523.18C585.59 540.21 606.51 548.22 623.08 539.56C638.45 531.54 645.31 512.58 637.7 496.79C634.14 489.37 627.8 483.78 620.8 479.66C615.74 476.68 610.37 474.86 604.67 473.7C557.34 464 531.23 514.5 511.48 547.98C506.97 555.65 502.17 563.18 497.5 570.75C457.5 575.98 422.1 545.95 426.05 504.5C427.82 485.81 440.09 470.54 449.44 454.96C460.04 437.29 471.03 419.85 481.83 402.31C496.04 379.24 506.18 357.72 535.28 351.67C540.09 350.67 545.39 350.05 550.32 350.44C566.3 351.69 581.56 357.97 592.33 370.19C599.63 378.48 604.81 388.57 610.54 397.95C619.39 412.43 628.3 426.86 637.1 441.37C642.5 450.28 648.13 459.07 653.5 468.01C657.4 474.49 661.85 480.69 664.75 487.72C670.83 502.42 670.58 519.36 664.49 534C651.81 564.51 615.28 579.62 584.75 566.72C568.91 560.02 557.72 547.1 551.11 531.5ZM605.79 444.5C597.42 431.22 589.21 417.8 581.03 404.41C574.67 394 569 383.7 556.45 380.07C544.62 376.64 532.12 380.31 523.84 389.33C517.17 396.61 512.62 406.55 507.45 414.94C497.41 431.23 487.36 447.52 477.36 463.83C470.8 474.55 457.71 491.88 454.99 503.5C450.94 520.8 462.95 541.03 481.5 542.24C485.6 536.48 488.93 530.17 492.63 524.16C510.63 494.84 528.86 463.37 562.77 450.31C571.96 446.77 581.67 444.8 591.5 444.32C596.26 444.09 601.18 445.38 605.79 444.5Z"
            fill="#5950fc"
            fillRule="evenodd"
            stroke="#6E72FF"
            strokeWidth="0.25"
            strokeLinejoin="round"
            mask="url(#ardiumSweepMask)"
          />
        </svg>

        <div className="preloader-wordmark-mask">
          <span className="preloader-wordmark">ardium</span>
        </div>
        <div className="preloader-track">
          <div className="preloader-bar" />
        </div>
      </div>
    </div>
  );
}
