import type { CSSProperties, FC, ReactNode } from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLORS = {
  bg0: "#0a0c14",
  bg1: "#12182a",
  accent: "#4285f4",
  accent2: "#a855f7",
  text: "#e8eaed",
  muted: "#9aa0a6",
  card: "rgba(255,255,255,0.06)",
  border: "rgba(255,255,255,0.12)",
};

const MODEL_ROWS = [
  {
    name: "E2B",
    params: "2.3B eff · 5.1B w/ embeddings",
    layers: "35",
    context: "128K",
    modalities: "Text · image · audio",
    role: "Mobile · edge · IoT",
  },
  {
    name: "E4B",
    params: "4.5B eff · 8B w/ embeddings",
    layers: "42",
    context: "128K",
    modalities: "Text · image · audio",
    role: "Mobile · edge · IoT",
  },
  {
    name: "31B dense",
    params: "30.7B parameters",
    layers: "60",
    context: "256K",
    modalities: "Text · image · video (frames)",
    role: "Workstation · fine-tuning",
  },
  {
    name: "26B A4B MoE",
    params: "25.2B total · 3.8B active",
    layers: "30",
    context: "256K",
    modalities: "Text · image · video (frames)",
    role: "Fast inference · MoE",
  },
] as const;

const springIntro = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, mass: 0.9, stiffness: 120 },
  });

const FadeIn: FC<{
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = springIntro(frame, fps, delay);
  const opacity = interpolate(t, [0, 1], [0, 1]);
  const y = interpolate(t, [0, 1], [24, 0]);
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

const Background: FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(145deg, ${COLORS.bg0} 0%, ${COLORS.bg1} 45%, #1a1030 100%)`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 80% 50% at 70% 20%, ${COLORS.accent}22 0%, transparent 55%)`,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 60% 40% at 15% 80%, ${COLORS.accent2}18 0%, transparent 50%)`,
      }}
    />
  </AbsoluteFill>
);

const TitleBlock: FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
}> = ({ eyebrow, title, subtitle }) => (
  <div style={{ maxWidth: 1040 }}>
    <div
      style={{
        fontSize: 22,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: COLORS.muted,
        marginBottom: 16,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {eyebrow}
    </div>
    <h1
      style={{
        margin: 0,
        fontSize: 72,
        lineHeight: 1.05,
        fontWeight: 700,
        color: COLORS.text,
        fontFamily: "system-ui, sans-serif",
        background: `linear-gradient(90deg, ${COLORS.text}, ${COLORS.accent})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {title}
    </h1>
    {subtitle ? (
      <p
        style={{
          marginTop: 24,
          fontSize: 28,
          lineHeight: 1.45,
          color: COLORS.muted,
          fontFamily: "system-ui, sans-serif",
          maxWidth: 920,
        }}
      >
        {subtitle}
      </p>
    ) : null}
  </div>
);

const BulletList: FC<{ items: string[]; startDelay?: number }> = ({
  items,
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: "none",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        marginTop: 36,
      }}
    >
      {items.map((item, i) => {
        const d = startDelay + i * 5;
        const t = springIntro(frame, fps, d);
        const opacity = interpolate(t, [0, 1], [0, 1]);
        const x = interpolate(t, [0, 1], [-16, 0]);
        return (
          <li
            key={item}
            style={{
              opacity,
              transform: `translateX(${x}px)`,
              fontSize: 26,
              color: COLORS.text,
              fontFamily: "system-ui, sans-serif",
              display: "flex",
              alignItems: "flex-start",
              gap: 16,
            }}
          >
            <span
              style={{
                color: COLORS.accent,
                fontWeight: 700,
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              ▸
            </span>
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
};

const SpecsTable: FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const header = ["Model", "Parameters", "Layers", "Context", "I/O", "Target"];
  return (
    <div
      style={{
        marginTop: 32,
        borderRadius: 16,
        overflow: "hidden",
        border: `1px solid ${COLORS.border}`,
        background: COLORS.card,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.35fr 0.55fr 0.65fr 1.2fr 1.1fr",
          gap: 0,
          padding: "14px 18px",
          fontSize: 15,
          fontWeight: 600,
          color: COLORS.muted,
          fontFamily: "system-ui, sans-serif",
          borderBottom: `1px solid ${COLORS.border}`,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {header.map((h) => (
          <div key={h}>{h}</div>
        ))}
      </div>
      {MODEL_ROWS.map((row, i) => {
        const t = springIntro(frame, fps, 4 + i * 6);
        const opacity = interpolate(t, [0, 1], [0, 1]);
        return (
          <div
            key={row.name}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.35fr 0.55fr 0.65fr 1.2fr 1.1fr",
              gap: 0,
              padding: "16px 18px",
              fontSize: 19,
              color: COLORS.text,
              fontFamily: "system-ui, sans-serif",
              alignItems: "center",
              borderTop: `1px solid ${COLORS.border}`,
              opacity,
              background:
                i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
            }}
          >
            <div style={{ fontWeight: 700, color: COLORS.accent2 }}>
              {row.name}
            </div>
            <div>{row.params}</div>
            <div>{row.layers}</div>
            <div>{row.context}</div>
            <div style={{ fontSize: 17, color: COLORS.muted }}>
              {row.modalities}
            </div>
            <div style={{ fontSize: 17, color: COLORS.muted }}>{row.role}</div>
          </div>
        );
      })}
    </div>
  );
};

const ArchDiagram: FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blocks = [
    { label: "Multimodal inputs", sub: "Text · image · audio (small) · video frames" },
    { label: "Hybrid attention", sub: "Local sliding window + sparse global layers" },
    { label: "Long context", sub: "128K (E2B/E4B) · 256K (26B/31B)" },
    { label: "Agent-ready outputs", sub: "Function calling · JSON · system prompts" },
  ];
  return (
    <div
      style={{
        marginTop: 40,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        maxWidth: 980,
      }}
    >
      {blocks.map((b, i) => {
        const t = springIntro(frame, fps, 3 + i * 8);
        const opacity = interpolate(t, [0, 1], [0, 1]);
        const scale = interpolate(t, [0, 1], [0.96, 1]);
        return (
          <div
            key={b.label}
            style={{
              opacity,
              transform: `scale(${scale})`,
              transformOrigin: "left center",
              padding: "22px 28px",
              borderRadius: 14,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.card,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.text,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              {b.label}
            </div>
            <div
              style={{
                fontSize: 20,
                color: COLORS.muted,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              {b.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ProgressBar: FC<{ progress: number }> = ({ progress }) => (
  <div
    style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: 4,
      background: "rgba(255,255,255,0.08)",
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${Math.min(100, Math.max(0, progress))}%`,
        background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
      }}
    />
  </div>
);

export const Gemma4Tech: FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" },
  );

  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill style={{ padding: "64px 72px" }}>
        <Sequence durationInFrames={100} name="Intro">
          <FadeIn>
            <TitleBlock
              eyebrow="Technical overview"
              title="Google Gemma 4"
              subtitle="Open-weight multimodal models from Google DeepMind— sized from edge devices to workstations, with long context and agent-style tooling."
            />
          </FadeIn>
          <FadeIn delay={12}>
            <div
              style={{
                marginTop: 48,
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              {["Apache 2.0", "140+ languages", "Function calling", "p-RoPE"].map(
                (tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 999,
                      border: `1px solid ${COLORS.border}`,
                      color: COLORS.text,
                      fontSize: 18,
                      fontFamily: "system-ui, sans-serif",
                      background: "rgba(255,255,255,0.05)",
                    }}
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </FadeIn>
        </Sequence>

        <Sequence from={100} durationInFrames={170} name="What changed">
          <TitleBlock
            eyebrow="Why it matters"
            title="Intelligence per parameter"
            subtitle="Four checkpoints cover the same API surface with different compute budgets—pick latency on-device or depth on a GPU."
          />
          <BulletList
            startDelay={8}
            items={[
              "E2B/E4B: effective-parameter design (PLE) keeps RAM and battery in check on phones and boards.",
              "26B A4B MoE: ~3.8B active params per step for high throughput without a 30B dense cost.",
              "31B dense: maximum quality for coding, reasoning, and supervised fine-tunes.",
              "Unified stack: hybrid attention + 262K vocab + shared safety and evaluation harness.",
            ]}
          />
        </Sequence>

        <Sequence from={270} durationInFrames={260} name="Specs">
          <FadeIn>
            <TitleBlock
              eyebrow="Model card snapshot"
              title="Family at a glance"
              subtitle="Figures summarized from Google’s Gemma 4 documentation—verify exact numbers before production baselines."
            />
          </FadeIn>
          <FadeIn delay={10}>
            <SpecsTable />
          </FadeIn>
        </Sequence>

        <Sequence from={530} durationInFrames={200} name="Architecture">
          <FadeIn>
            <TitleBlock
              eyebrow="Under the hood"
              title="Architecture you can reason about"
              subtitle="Not just scale—how context and modalities are handled shapes what you can build."
            />
          </FadeIn>
          <ArchDiagram />
        </Sequence>

        <Sequence from={730} durationInFrames={140} name="Deploy">
          <TitleBlock
            eyebrow="Shipping"
            title="Where each size lands"
            subtitle="Match model to hardware: edge gallery and mobile SoCs for E-series; consumer and datacenter GPUs for 26B/31B (quantization helps locally)."
          />
          <BulletList
            startDelay={6}
            items={[
              "Edge & mobile: E2B/E4B for offline assistants, vision+audio pipelines, and low-latency UX.",
              "Workstation: 26B MoE when you need speed; 31B dense when quality is the bottleneck.",
              "Integrations: Hugging Face, Ollama-style runners, Google AI Studio / Vertex—use the stack you already have.",
            ]}
          />
        </Sequence>

        <Sequence from={870} durationInFrames={90} name="Outro">
          <FadeIn>
            <TitleBlock
              eyebrow="Next step"
              title="Try Gemma 4 in your stack"
              subtitle="Read the official model card, run a small benchmark on your data, then scale the variant that fits your latency and quality envelope."
            />
          </FadeIn>
          <FadeIn delay={14}>
            <p
              style={{
                marginTop: 36,
                fontSize: 18,
                color: COLORS.muted,
                fontFamily: "system-ui, sans-serif",
                maxWidth: 800,
                lineHeight: 1.5,
              }}
            >
              Sources:{" "}
              <span style={{ color: COLORS.text }}>
                ai.google.dev/gemma (model card), deepmind.google/models/gemma/gemma-4
              </span>
              . This video is an educational summary, not an official Google product.
            </p>
          </FadeIn>
        </Sequence>

        <ProgressBar progress={progress} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
