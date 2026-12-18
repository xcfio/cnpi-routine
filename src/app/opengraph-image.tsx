// oxlint-disable next/no-img-element
import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { config } from "@/lib/config"
import { join } from "node:path"

export const alt = `${config.name} - ${config.tagline}`
export const size = {
    width: 1200,
    height: 630
}
export const contentType = "image/png"

export default async function Image() {
    let logoSrc = ""
    try {
        const logoBuffer = await readFile(join(process.cwd(), "public", "icon.png"))
        logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`
    } catch {
        try {
            const logoBuffer = await readFile(join(process.cwd(), "apps", "frontend", "public", "icon.png"))
            logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`
        } catch {
            logoSrc = ""
        }
    }

    return new ImageResponse(
        <div
            style={{
                background: "#09090b",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "center",
                padding: "80px",
                color: "#e8e8e8",
                fontFamily: "sans-serif",
                position: "relative"
            }}
        >
            {/* Background decorative pattern */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: "flex",
                    flexWrap: "wrap",
                    alignContent: "flex-start",
                    opacity: 0.15,
                    padding: "20px"
                }}
            >
                {Array.from({ length: 400 }).map((_, i) => (
                    <div
                        key={i}
                        style={{
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            background: "#ffffff",
                            margin: "20px"
                        }}
                    />
                ))}
            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    position: "relative"
                }}
            >
                {logoSrc && (
                    <img
                        src={logoSrc}
                        width={100}
                        height={100}
                        style={{
                            borderRadius: "24px",
                            marginBottom: "32px",
                            border: "2px solid rgba(255,255,255,0.1)"
                        }}
                    />
                )}
                <div
                    style={{
                        fontSize: "84px",
                        fontWeight: 300,
                        letterSpacing: "-0.02em",
                        color: "#ffffff",
                        marginBottom: "32px",
                        lineHeight: 1.1
                    }}
                >
                    {config.name}
                </div>
                <div
                    style={{
                        fontSize: "28px",
                        color: "rgba(255, 255, 255, 0.7)",
                        maxWidth: "800px",
                        lineHeight: 1.5
                    }}
                >
                    {config.description}
                </div>
            </div>

            <div
                style={{
                    position: "absolute",
                    bottom: "80px",
                    right: "80px",
                    fontSize: "20px",
                    letterSpacing: "0.3em",
                    color: "rgba(255, 255, 255, 0.4)",
                    textTransform: "lowercase"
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
