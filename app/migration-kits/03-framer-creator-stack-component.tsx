/**
 * StackSwitch — Framer Creator Stack Subscribe Component (Webhook / Server Proxy)
 * Drop this file into Framer -> Assets -> Code -> New Code Component.
 * Zero external dependencies. Connects your Framer landing page to a Make/n8n
 * webhook (see Kit 1 or Kit 2) or your own server-side proxy endpoint that adds
 * the required beehiiv v2 / Kit v4 Authorization header safely off-client.
 *
 * Security note: Never call beehiiv v2 or Kit v4 APIs directly from browser
 * code with a secret API key. Always route through a Make/n8n webhook or
 * serverless proxy (Cloudflare Worker / Vercel / Netlify Function).
 *
 * Built by StackSwitch · Tracking ID: aff_gemini
 */

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    payloadFormat: "webhook" | "kit-proxy"
    endpointUrl: string
    buttonText: string
    placeholder: string
    accentColor: string
    successMessage: string
}

export default function StackSwitchSubscribeForm(props: Props) {
    const {
        payloadFormat = "webhook",
        endpointUrl = "",
        buttonText = "Join Free",
        placeholder = "you@company.com",
        accentColor = "#38E59B",
        successMessage = "You're in — check your inbox!",
    } = props

    const [email, setEmail] = React.useState("")
    const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle")

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!email || !email.includes("@")) return
        if (!endpointUrl) {
            setStatus("error")
            return
        }

        setStatus("loading")
        try {
            const payload =
                payloadFormat === "kit-proxy"
                    ? {
                          email_address: email.trim().toLowerCase(),
                          utm_source: "framer_starter_kit",
                          utm_campaign: "aff_gemini",
                      }
                    : {
                          email: email.trim().toLowerCase(),
                          utm_source: "framer_starter_kit",
                          utm_campaign: "aff_gemini",
                      }

            const res = await fetch(endpointUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })

            if (!res.ok) throw new Error("Subscribe request failed")
            setStatus("done")
            setEmail("")
        } catch {
            setStatus("error")
        }
    }

    return (
        <div
            style={{
                width: "100%",
                fontFamily: "Inter, system-ui, -apple-system, sans-serif",
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    width: "100%",
                }}
            >
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={placeholder}
                    aria-label="Email address"
                    style={{
                        flex: "1 1 220px",
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: "1px solid #2A3448",
                        background: "#111827",
                        color: "#F9FAFB",
                        fontSize: 15,
                        outline: "none",
                    }}
                />
                <button
                    type="submit"
                    disabled={status === "loading"}
                    style={{
                        padding: "12px 20px",
                        borderRadius: 10,
                        border: "none",
                        background: accentColor,
                        color: "#062015",
                        fontWeight: 700,
                        fontSize: 15,
                        cursor: "pointer",
                    }}
                >
                    {status === "loading" ? "Subscribing..." : buttonText}
                </button>
            </form>

            {status === "done" && (
                <p style={{ marginTop: 8, fontSize: 13, color: accentColor }}>
                    {successMessage}
                </p>
            )}
            {status === "error" && (
                <p style={{ marginTop: 8, fontSize: 13, color: "#FF6B7A" }}>
                    Check your endpoint URL in Framer component properties (use a Make/n8n webhook for CORS-safe beehiiv/Kit forwarding).
                </p>
            )}
        </div>
    )
}

addPropertyControls(StackSwitchSubscribeForm, {
    payloadFormat: {
        type: ControlType.Enum,
        title: "Payload Format",
        options: ["webhook", "kit-proxy"],
        optionTitles: [
            "Make / n8n Webhook or beehiiv Proxy (Recommended)",
            "Server-Side Kit Proxy (email_address)",
        ],
        defaultValue: "webhook",
    },
    endpointUrl: {
        type: ControlType.String,
        title: "Webhook / Proxy URL",
        placeholder: "https://hook.eu2.make.com/...",
    },
    buttonText: {
        type: ControlType.String,
        title: "Button Label",
        defaultValue: "Join Free",
    },
    placeholder: {
        type: ControlType.String,
        title: "Input Placeholder",
        defaultValue: "you@company.com",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#38E59B",
    },
    successMessage: {
        type: ControlType.String,
        title: "Success Text",
        defaultValue: "You're in — check your inbox!",
    },
})
