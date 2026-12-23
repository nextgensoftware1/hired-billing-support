"use client";

/**
 * Fix: "Chat with HBS Support" did nothing.
 * Shows only when a chat link is set (NEXT_PUBLIC_CHAT_URL, e.g. your Tawk.to, Intercom
 * or WhatsApp Business link). With no link set it renders nothing, so visitors never
 * see a dead button.
 *
 * Usage (layout, once): <ChatButton />
 */
const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_URL;

export default function ChatButton() {
  if (!CHAT_URL) return null;
  return (
    <a className="fx-chat" href={CHAT_URL} target="_blank" rel="noopener noreferrer">
      Chat with HBS Support
      <style>{`
        .fx-chat { position: fixed; right: 18px; bottom: 18px; z-index: 50; padding: 12px 18px; border-radius: 99px;
          background: var(--ink); color: #fff; font-weight: 600; font-size: 14px; text-decoration: none;
          box-shadow: 0 12px 30px -12px rgba(10,22,40,.6); }
        .fx-chat:hover { background: var(--signal-deep); }
      `}</style>
    </a>
  );
}
