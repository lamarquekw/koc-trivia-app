import { ImageResponse } from "next/og";

/** App icon drawn in code: KOC blue tile with a big question mark. Full-bleed so it also works as a maskable icon. */
export function appIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1a8cff 0%, #0060a9 55%, #06294a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: size * 0.5, fontWeight: 800, lineHeight: 1 }}>?</div>
        <div style={{ fontSize: size * 0.13, fontWeight: 700, letterSpacing: size * 0.01, marginTop: size * 0.02 }}>KOC</div>
      </div>
    ),
    { width: size, height: size },
  );
}
