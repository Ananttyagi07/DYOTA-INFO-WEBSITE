import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { BRAND } from "@/lib/brand";

export const alt = `${BRAND.name}: ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/og-lockup.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "40px 80px", background: "linear-gradient(135deg,#fdfdfc 0%,#dfe2e7 40%,#f1f2f4 60%,#c4c9d1 100%)", color: "#0b0c0d" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 560 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, fontFamily: "monospace", color: "#3a3e44" }}>DYOTA INFOTECH</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 900, lineHeight: 1, letterSpacing: -3 }}>
            <span>Practical IT expertise.</span><span style={{ color: "#2a9cb7" }}>Reliable delivery.</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#3a3e44" }}>Consulting · Solutions · Support · Training</div>
        </div>
        <img src={logo} width={480} height={325} alt="" />
      </div>
    ),
    size,
  );
}
