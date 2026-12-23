import { ImageResponse } from "next/og"
import { config } from "@/lib/config"

export const alt = `${config.name} | ${config.tagline}`
export const size = {
    width: 1200,
    height: 630
}
export const contentType = "image/png"

export default function Image() {
    return new ImageResponse(
        <div
            style={{
                backgroundColor: "#09090b",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "72px",
                color: "#e8e8e8",
                fontFamily: "sans-serif",
                textAlign: "center"
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid #3b82f6",
                    borderRadius: "24px",
                    padding: "16px 28px",
                    marginBottom: "36px",
                    color: "#93c5fd",
                    fontSize: "28px",
                    fontWeight: 600
                }}
            >
                CNPI
            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center"
                }}
            >
                <div
                    style={{
                        fontSize: "76px",
                        fontWeight: 700,
                        color: "#ffffff",
                        marginBottom: "24px",
                        lineHeight: 1.15
                    }}
                >
                    {config.name}
                </div>
                <div
                    style={{
                        fontSize: "28px",
                        color: "#cbd5e1",
                        maxWidth: "900px",
                        lineHeight: 1.4
                    }}
                >
                    {config.tagline}
                </div>
            </div>
            <div
                style={{
                    position: "absolute",
                    bottom: "40px",
                    fontSize: "20px",
                    color: "#94a3b8"
                }}
            >
                {config.url.hostname}
            </div>
        </div>,
        {
            ...size
        }
    )
}
