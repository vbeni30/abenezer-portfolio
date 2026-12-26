"use client";

import { useEffect, type ReactNode } from "react";
import { siteConfig } from "@/lib/site";

const LOGO_PATH =
  "M435.94 692.40 C439.85 692.34 440.37 692.27 440.27 691.79 C440.20 691.40 439.28 691.02 437.17 690.48 C433.01 689.44 431.21 688.90 428.50 687.92 C422.67 685.79 415.51 682.67 412.67 681.00 C411.84 680.52 409.52 679.25 407.50 678.18 C401.92 675.23 400.00 674.12 398.00 672.68 C396.99 671.95 395.38 670.82 394.41 670.16 C392.65 668.95 387.72 664.87 383.55 661.17 C378.39 656.59 370.01 645.60 365.25 637.17 C360.88 629.43 353.81 613.61 351.51 606.42 C351.20 605.45 350.77 604.67 350.55 604.67 C350.33 604.67 349.88 605.45 349.54 606.42 C348.10 610.51 345.85 616.10 344.18 619.67 C343.20 621.77 342.05 624.32 341.63 625.33 C339.54 630.33 332.21 642.79 328.38 647.83 C322.43 655.68 314.30 663.92 307.05 669.49 C302.38 673.07 297.45 676.40 296.05 676.92 C295.75 677.03 294.07 677.96 292.33 678.99 C288.38 681.32 282.38 684.16 277.17 686.19 C272.69 687.93 264.33 690.83 262.89 691.15 C262.37 691.27 262.01 691.54 262.09 691.76 C262.18 692.05 263.75 692.22 267.36 692.33 C272.11 692.49 425.96 692.55 435.94 692.40 Z M768.93 691.95 C769.01 691.54 768.47 691.24 766.72 690.70 C765.44 690.32 764.20 690.00 763.97 690.00 C763.73 690.00 761.28 689.03 758.52 687.85 C755.76 686.67 752.69 685.39 751.70 685.00 C748.12 683.61 739.21 678.68 733.67 675.02 C721.96 667.30 711.91 658.34 699.65 644.70 C692.95 637.25 683.09 624.24 677.66 615.67 C671.30 605.64 661.03 591.38 653.40 582.00 C649.59 577.32 639.69 567.08 634.50 562.46 C628.80 557.38 618.65 549.55 614.12 546.75 C612.86 545.97 610.63 544.57 609.17 543.64 C606.41 541.90 594.57 535.93 591.33 534.65 C585.63 532.39 582.14 531.23 575.92 529.52 C564.07 526.26 555.01 525.00 540.00 524.50 C534.13 524.31 520.93 524.94 515.50 525.66 C510.30 526.36 501.74 527.67 492.33 529.21 C490.78 529.47 488.30 529.81 486.83 529.97 C485.37 530.14 482.97 530.47 481.50 530.70 C479.98 530.95 475.97 531.14 472.17 531.15 C466.57 531.16 465.21 531.07 463.67 530.55 C458.19 528.73 453.64 525.24 449.69 519.83 C446.57 515.57 444.37 510.30 442.65 503.00 C442.28 501.44 441.75 499.27 441.46 498.17 C439.97 492.36 439.49 489.80 439.00 485.00 C438.84 483.44 438.55 481.64 438.35 481.00 C438.16 480.36 438.00 479.26 438.00 478.55 C438.00 477.84 437.78 476.03 437.51 474.54 C437.00 471.75 436.40 466.18 435.50 456.00 C434.66 446.37 434.30 443.22 434.02 442.71 C433.46 441.71 433.09 443.52 432.87 448.33 C432.76 450.99 432.52 454.52 432.36 456.17 C432.19 457.82 431.89 460.89 431.69 463.00 C431.17 468.57 430.33 477.42 430.02 480.50 C429.87 481.97 429.58 484.22 429.36 485.50 C429.14 486.78 428.73 489.26 428.44 491.00 C427.14 498.91 424.61 507.53 421.90 513.33 C416.81 524.21 409.32 530.21 394.50 535.30 C391.12 536.46 382.39 538.56 378.00 539.28 C368.29 540.85 360.84 541.90 357.43 542.18 C353.06 542.53 353.07 543.98 357.44 544.01 C359.08 544.02 365.71 544.92 369.67 545.67 C374.64 546.60 375.68 546.77 378.00 547.01 C381.51 547.38 383.74 547.83 390.33 549.53 C400.58 552.16 409.37 556.77 414.87 562.40 C417.75 565.35 419.11 567.40 421.32 572.12 C426.00 582.15 429.11 596.40 431.00 616.50 C431.17 618.33 431.46 621.11 431.63 622.67 C431.80 624.23 432.20 628.95 432.50 633.17 C433.10 641.52 433.20 642.33 433.63 642.33 C434.22 642.33 434.21 642.38 435.51 626.67 C435.79 623.27 436.18 619.23 436.38 617.67 C436.57 616.11 436.86 613.48 437.02 611.83 C437.18 610.18 437.62 606.81 438.01 604.33 C438.40 601.86 438.84 599.01 438.99 598.00 C439.14 596.99 439.41 595.49 439.60 594.67 C439.78 593.84 440.19 591.97 440.50 590.50 C440.82 589.03 441.28 587.17 441.54 586.36 C441.79 585.55 442.00 584.56 442.00 584.16 C442.00 582.82 444.69 575.20 446.38 571.76 C450.42 563.50 456.73 557.45 465.25 553.69 C472.11 550.66 482.02 548.02 486.67 547.99 C487.68 547.98 489.47 547.76 490.67 547.50 C493.65 546.84 502.80 546.84 506.22 547.50 C507.66 547.77 509.73 548.00 510.83 548.00 C511.93 548.01 513.57 548.23 514.47 548.50 C515.37 548.78 516.62 549.00 517.26 549.00 C518.32 549.00 524.31 550.57 528.67 551.99 C533.40 553.54 541.59 557.19 545.33 559.43 C548.77 561.49 554.62 566.24 558.33 569.99 C566.05 577.79 571.26 586.43 573.66 595.42 C575.92 603.91 576.51 611.68 575.52 620.00 C573.62 635.94 568.68 648.50 559.85 659.83 C555.68 665.19 553.85 667.16 548.92 671.56 C541.58 678.14 536.65 681.66 530.50 684.75 C527.79 686.11 519.34 689.63 516.67 690.52 C514.51 691.24 513.61 691.87 514.36 692.15 C515.22 692.47 526.51 692.50 648.33 692.50 C759.65 692.50 768.83 692.46 768.93 691.95 Z M613.44 513.45 C613.55 513.34 612.96 511.95 612.11 510.37 C610.64 507.62 606.96 501.04 606.32 500.00 C605.47 498.63 602.00 492.60 602.00 492.49 C602.00 492.42 601.53 491.57 600.96 490.60 C600.38 489.63 598.86 486.96 597.58 484.67 C596.29 482.38 594.91 479.90 594.50 479.17 C594.08 478.43 592.74 476.03 591.50 473.83 C590.27 471.63 587.72 467.13 585.84 463.83 C583.96 460.53 581.11 455.51 579.51 452.67 C577.90 449.82 575.95 446.38 575.17 445.00 C574.39 443.62 573.22 441.50 572.57 440.27 C571.92 439.05 570.58 436.65 569.58 434.94 C562.68 423.12 559.53 417.54 554.90 408.93 C554.23 407.70 553.04 405.60 552.24 404.27 C551.44 402.93 550.06 400.48 549.17 398.83 C548.29 397.18 547.24 395.23 546.85 394.50 C546.45 393.77 544.25 389.94 541.95 386.00 C539.65 382.06 537.24 377.86 536.60 376.67 C535.33 374.30 529.65 364.28 526.87 359.50 C525.91 357.85 522.90 352.53 520.18 347.67 C514.71 337.91 514.16 336.93 509.58 329.00 C506.45 323.57 502.07 315.81 498.17 308.78 C497.07 306.80 495.62 304.20 494.96 303.01 C494.29 301.81 493.13 299.78 492.38 298.50 C491.63 297.22 489.55 293.62 487.78 290.50 C486.00 287.38 484.39 284.73 484.20 284.60 C483.67 284.24 483.03 284.95 481.93 287.15 C481.37 288.26 480.48 289.80 479.94 290.58 C478.56 292.60 475.08 299.66 473.58 303.50 C473.30 304.23 472.54 306.11 471.89 307.67 C471.25 309.22 470.12 312.30 469.39 314.50 C460.74 340.36 458.28 366.77 462.16 392.17 C463.45 400.60 465.94 411.80 467.68 417.00 C471.32 427.91 474.90 435.85 479.99 444.33 C484.93 452.57 488.42 457.20 494.48 463.57 C504.19 473.77 517.20 481.74 530.79 485.83 C537.80 487.94 547.39 490.19 552.96 491.02 C554.12 491.20 555.20 491.42 555.36 491.52 C555.51 491.61 556.58 491.83 557.74 491.99 C559.70 492.28 560.86 492.52 566.33 493.77 C568.94 494.37 572.01 495.19 573.45 495.66 C580.43 497.98 583.65 499.00 584.01 499.00 C584.64 499.00 591.63 501.81 595.83 503.75 C601.16 506.21 606.88 509.40 610.06 511.67 C612.93 513.73 613.08 513.81 613.44 513.45 Z";

export default function Portfolio({ homeGrid }: { homeGrid?: ReactNode }) {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const run = () => {
      import("@/lib/init-portfolio").then((mod) => {
        if (cancelled) return;
        mod.initPortfolio().then((fn) => {
          if (!cancelled) cleanup = fn;
        });
      });
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
        cleanup?.();
      };
    }
    run();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="bar">
        <p className="role">{siteConfig.role}</p>
        <p className="time" id="time" aria-label="Current local time" />
        <nav className="nav" aria-label="Main">
          <a href="/#work" data-nav="work">
            Work <sup>6</sup>
          </a>
          <a href="/#info" data-nav="info">
            Info
          </a>
          <a href="/#contact" data-nav="contact">
            Contact
          </a>
        </nav>
      </header>

      <a className="logo" href="/#top" data-link aria-label="Abenezer Demissew, home">
        <svg className="mk" viewBox="256.0 278.3 518.7 420.0" aria-hidden="true" focusable="false">
          <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
        </svg>
      </a>

      <div className="curtain" id="curtain" aria-hidden="true" />
      <div className="cursor" id="cursor" aria-hidden="true">
        <span>View</span>
      </div>
      <figure className="peek" id="peek" aria-hidden="true">
        <img alt="" width={380} height={475} />
      </figure>

      <main id="main" tabIndex={-1}>
        <div className="view" id="v-home">
          <section className="intro" id="top" aria-labelledby="h-home">
            <h1 id="h-home" className="lead" data-in>
              {siteConfig.tagline}
            </h1>
            <div className="intro-side" data-in>
              <p>Available for freelance and studio projects.</p>
              <p>
                <a className="ul" href="/#contact">
                  Start a project
                </a>
              </p>
            </div>
          </section>

          <section className="work" id="work" aria-labelledby="h-work">
            <div className="tools">
              <h2 id="h-work" className="label">
                Selected work
              </h2>
              <div className="filters" role="group" aria-label="Filter projects" id="filters" />
              <div className="views" role="group" aria-label="Layout">
                <button type="button" className="tg" data-view="grid" aria-pressed="true">
                  Grid
                </button>
                <button type="button" className="tg" data-view="list" aria-pressed="false">
                  Index
                </button>
              </div>
            </div>
            <div className="grid" id="grid">
              {homeGrid}
            </div>
            <ol className="list" id="list" hidden />
          </section>

          <section className="archive" aria-labelledby="h-arch">
            <div className="sec-head">
              <h2 id="h-arch" className="label">
                Archive
              </h2>
              <p className="muted">Details from every project. Select one to open its case study.</p>
            </div>
            <div className="board" id="board" />
          </section>

          <section className="info" id="info" aria-labelledby="h-info">
            <h2 id="h-info" className="label">
              Info
            </h2>
            <div className="info-body">
              <p className="bio">
                I design identities and the things they live on: packaging, signage, posters and websites. I studied
                electrical and computer engineering, so I design screens I can also build.
              </p>
              <div className="cols">
                <div>
                  <h3>Services</h3>
                  <ul>
                    <li>Brand identity</li>
                    <li>Packaging</li>
                    <li>Posters and print</li>
                    <li>Websites</li>
                  </ul>
                </div>
                <div>
                  <h3>Background</h3>
                  <ul>
                    <li>B.Sc. Electrical and Computer Engineering, AASTU, 2026</li>
                    <li>Frontend developer</li>
                    <li>
                      Co-founder,{" "}
                      <a className="ul" href="https://internova-lab.vercel.app" rel="noopener noreferrer">
                        Internova Labs
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>Tools</h3>
                  <ul>
                    <li>Figma</li>
                    <li>Photoshop</li>
                    <li>HTML, CSS, JavaScript</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="view" id="v-case" hidden />
        <div className="view" id="v-lost" hidden>
          <section className="lost" aria-labelledby="h-lost">
            <h1 id="h-lost" className="big">
              Not found
            </h1>
            <p>
              This page doesn’t exist.{" "}
              <a className="ul" href="/#work">
                See the work
              </a>
            </p>
          </section>
        </div>
      </main>

      <footer className="foot" id="contact" aria-labelledby="h-contact">
        <div className="foot-top">
          <h2 id="h-contact" className="label">
            Contact
          </h2>
          <div className="foot-mail">
            <a className="mail" href="mailto:abenidemiss300@gmail.com">
              abenidemiss300@gmail.com
            </a>
            <button className="copy" type="button" id="copy">
              Copy
            </button>
            <span className="copied" id="copied" role="status" />
          </div>
          <ul className="foot-links">
            <li>
              <a className="ul" href="https://internova-lab.vercel.app" rel="noopener noreferrer">
                Internova Labs
              </a>
            </li>
            <li>
              <a className="ul" href="/#top" data-link>
                Back to top
              </a>
            </li>
          </ul>
        </div>
        <div className="foot-mark">
          <p className="wordmark" aria-hidden="true">
            <span className="ch">v</span>
            <span className="ch">b</span>
            <span className="ch">e</span>
            <span className="ch">n</span>
            <span className="ch ci">
              ı<i className="tt" />
            </span>
          </p>
        </div>
        <div className="foot-bot">
          <span>© 2026 Abenezer Demissew</span>
          <a className="tel" href="tel:+251930905014">
            +251 930 905 014
          </a>
        </div>
      </footer>
    </>
  );
}