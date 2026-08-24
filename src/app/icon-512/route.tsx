import { ImageResponse } from "next/og";

export async function GET() {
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
          fontSize: 200,
          fontWeight: 700,
          letterSpacing: -8,
          border: "28px solid #E8C46E",
        }}
      >
        CT
      </div>
    ),
    { width: 512, height: 512 },
  );
}
