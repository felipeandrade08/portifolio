import { ImageResponse } from "next/og";

export const alt = "Felipe Andrade, estudante de desenvolvimento full stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 85% 10%, #1a2a55 0%, #070b14 55%)",
          color: "#e6edf7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 26, color: "#5fe0b0", letterSpacing: 4 }}>EM BUSCA DE ESTÁGIO EM TI</div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 24 }}>Felipe Andrade</div>
        <div style={{ fontSize: 48, color: "#55d8f4", marginTop: 8 }}>Estudante de desenvolvimento full stack</div>
        <div style={{ fontSize: 28, color: "#8b9bb4", marginTop: 40 }}>Next.js · TypeScript · Node.js · SQL · Python</div>
      </div>
    ),
    size,
  );
}
