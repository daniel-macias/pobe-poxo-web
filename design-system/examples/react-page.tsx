"use client";

/*
 * A small page composed from the React components. Brand-neutral: every colour
 * is a token, so the same file renders in any theme. Pair it with CSS such as:
 *
 *   .example-hero .g-poster__inner { min-height: 90svh; display: grid; align-items: center; }
 *   .example-hero__title { --g-title-size: var(--g-display-xl); position: relative; z-index: 2; }
 *   .example-spread { align-items: center; padding-block: 72px; }
 *   .example-spread__art { grid-column: 1 / span 7; position: relative; aspect-ratio: 1; }
 *   .example-spread__text { grid-column: 8 / span 5; --g-rise-delay: .2s; }
 */
import { ConcentricCircles, EditorialLabel, ExpressiveTitle, PosterSection, Reveal } from "../react";

const A = "var(--g-accent)", SOFT = "var(--g-accent-2)", STRONG = "var(--g-accent-strong)";
const PAPER = "var(--g-paper)", INK = "var(--g-ink)";

export default function ExamplePage() {
  return (
    <main style={{ overflow: "clip" }}>
      <PosterSection
        className="example-hero"
        aria-label="Introduction"
        corners={{
          tl: <EditorialLabel>A real descriptor</EditorialLabel>,
          br: <a href="#work" className="g-label">Selected work <span aria-hidden="true">↓</span></a>,
        }}
        backdrop={
          <ConcentricCircles
            className="g-circles--intro"
            size="clamp(520px, 90vw, 1000px)"
            x="78%"
            palette={[A, PAPER, SOFT, PAPER, A, PAPER, STRONG, PAPER]}
            steps={[10, 2.5, 7, 2, 11, 3, 2.2, 3.5]}
            arcs={[1, 1, 1, 1, 1, 1, 0.62, 1]}
            core={34}
            coreColor="var(--g-paper-2)"
            drift={14}
          />
        }
      >
        <ExpressiveTitle
          as="h1"
          animate="load"
          className="example-hero__title"
          lines={[
            { text: "Studio", tone: "solid", upper: true, jitter: true },
            { text: "a subtitle", tone: "outline", scale: 0.42, shift: "1.1em" },
            { text: "Name", tone: "accent", upper: true, scale: 0.62 },
          ]}
        />
      </PosterSection>

      <Reveal as="article" id="work" className="g-wrap g-grid g-ring-host example-spread">
        <div className="example-spread__art g-rise">
          <ConcentricCircles variant="rings" size="120%" drift={16} reveal
            palette={[A, INK, SOFT, INK]} weights={[5, 0.5, 3, 1]} steps={[9, 7, 6, 8]} arcs={[1, 1, 0.45, 1]} count={8} />
        </div>
        <div className="example-spread__text g-rise">
          <EditorialLabel rule>Genre or status</EditorialLabel>
          <h2 className="g-display" style={{ fontSize: "var(--g-display-xs)", lineHeight: 0.9 }}>Work title</h2>
          <p>One meaningful sentence about the work. Body text stays plain and readable.</p>
        </div>
      </Reveal>
    </main>
  );
}
