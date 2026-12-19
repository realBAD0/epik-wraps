import { Camera, Instagram, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";

export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="content-placeholder">{children}</span>;
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`wordmark${compact ? " wordmark-compact" : ""}`}
      href="#home"
      aria-label="EPIK WRAPS home"
    >
      <span className="wordmark-type">
        <strong>EPIK WRAPS</strong>
      </span>
    </a>
  );
}

export function WhatsAppButton({ floating = false }: { floating?: boolean }) {
  return (
    <a
      className={floating ? "whatsapp-float" : "button button-whatsapp"}
      href={whatsappLink("Hello EPIK WRAPS, I would like to enquire about your services.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with EPIK WRAPS on WhatsApp"
    >
      <MessageCircle aria-hidden="true" size={18} />
      {!floating && <span>Chat on WhatsApp</span>}
    </a>
  );
}

export function PhotoPlaceholder({ label = "Photo coming soon" }: { label?: string }) {
  return (
    <div className="photo-placeholder">
      <span className="photo-placeholder-icon" aria-hidden="true">
        <Camera size={24} strokeWidth={1.4} />
      </span>
      <span>{label}</span>
    </div>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a
        href={site.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="EPIK WRAPS on Instagram"
      >
        <Instagram size={18} />
      </a>
      <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="EPIK WRAPS on Facebook">
        <span className="facebook-letter" aria-hidden="true">
          f
        </span>
      </a>
    </div>
  );
}
