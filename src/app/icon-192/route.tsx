import { ImageResponse } from "next/og";

function mark(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#071018",
          color: "#E8C46E",
          fontSize: size * 0.38,
          fontWeight: 700,
          letterSpacing: -2,
          border: `${Math.max(8, size * 0.04)}px solid #E8C46E`,
        }}
      >
        CT
      </div>
    ),
    { width: size, height: size },
  );
}

export async function GET() {
  return mark(192);
}
