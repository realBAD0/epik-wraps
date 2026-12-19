import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  PhotoPlaceholder,
  Placeholder,
  SocialLinks,
  WhatsAppButton,
  Wordmark,
} from "@/components/site/Bits";
import { photos } from "@/lib/photos";
import { reasons } from "@/lib/reasons";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const navigation = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
] as const;

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [formSent, setFormSent] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (photos.length < 2) return;
    const interval = window.setInterval(() => {
      setHeroIndex((index) => (index + 1) % photos.length);
    }, 8500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (photos.length < 2) return;
    const interval = window.setInterval(() => {
      setGalleryIndex((index) => {
        const nextIndex = (index + 1) % photos.length;
        const container = galleryRef.current;
        const card = container?.children.item(nextIndex) as HTMLElement | null;
        if (container && card) {
          container.scrollTo({ left: card.offsetLeft - container.offsetLeft, behavior: "smooth" });
        }
        return nextIndex;
      });
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((index) => (index === null ? null : (index + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((index) =>
          index === null ? null : (index - 1 + photos.length) % photos.length,
        );
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const email = String(formData.get("email") ?? "");
    const service = String(formData.get("service") ?? "");
    const message = String(formData.get("message") ?? "");
    const enquiry = [
      "Hello EPIK WRAPS, I would like to make an enquiry.",
      `Name: ${name}`,
      `Phone: ${phone || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service || "Not specified"}`,
      `Message: ${message}`,
    ].join("\n");

    window.open(whatsappLink(enquiry), "_blank", "noopener,noreferrer");
    setFormSent(true);
  }

  function moveLightbox(direction: -1 | 1) {
    setLightboxIndex((index) =>
      index === null ? null : (index + direction + photos.length) % photos.length,
    );
  }

  const heroPhoto = photos[heroIndex];
  const lightboxPhoto = lightboxIndex === null ? null : photos[lightboxIndex];

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Wordmark />
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav-book" href="#contact" onClick={() => setMenuOpen(false)}>
              Book now <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" aria-hidden="true">
            {heroPhoto ? (
              <img key={heroPhoto.id} src={heroPhoto.full} alt="" fetchPriority="high" />
            ) : (
              <div className="hero-art">
                <div className="hero-art-orbit hero-art-orbit-one" />
                <div className="hero-art-orbit hero-art-orbit-two" />
                <div className="hero-car-silhouette" />
                <span className="hero-art-label">EPIK WRAPS · CAPE TOWN</span>
              </div>
            )}
            <div className="hero-scrim" />
          </div>
          <div className="hero-content page-width">
            <p className="eyebrow eyebrow-light reveal">Vehicle wraps · Cape Town</p>
            <h1 className="reveal">
              Make your
              <br />
              <span>mark.</span>
            </h1>
            <p className="hero-copy reveal">
              Full and partial vinyl wraps, plus frontal and full PPF wraps.
            </p>
            <div className="hero-actions reveal">
              <a
                className="button button-gold"
                href={whatsappLink("Hello EPIK WRAPS, I would like to book a consultation.")}
                target="_blank"
                rel="noreferrer"
              >
                Book now <ArrowUpRight size={16} />
              </a>
              <a className="hero-link" href="#gallery">
                Explore our work <ArrowDown size={15} />
              </a>
            </div>
            {!heroPhoto && (
              <div className="hero-photo-note">
                <span className="status-dot" />
                <Placeholder>Add your hero photo to src/assets/photos</Placeholder>
              </div>
            )}
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span>
            <i />
            <span>0{Math.max(photos.length, 1)}</span>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about">
            <span>Scroll to discover</span>
            <ChevronDown size={15} />
          </a>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <div className="intro-title reveal">
              <p className="eyebrow">01 — About EPIK</p>
              <h2>Personalise the drive.</h2>
            </div>
            <div className="intro-copy reveal">
              <p className="lead">
                A vehicle wrap is a chance to make your own statement. EPIK WRAPS offers vinyl wraps
                and paint protection film services in Cape Town.
              </p>
              <p className="muted-copy">
                <Placeholder>Add your story, experience, and what inspires your work.</Placeholder>
              </p>
              <a className="text-link" href="#services">
                Discover our services <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="page-width intro-visual reveal">
            {photos[1] ? (
              <img src={photos[1].full} alt={photos[1].alt} loading="lazy" />
            ) : (
              <PhotoPlaceholder label="Add a team or workshop photo" />
            )}
            <div className="intro-visual-caption">
              <span>EPIK WRAPS</span>
              <span>CAPE TOWN, SOUTH AFRICA</span>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-width">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow eyebrow-light">02 — What we do</p>
                <h2>Our services</h2>
              </div>
              <p className="section-heading-note">
                <Placeholder>Add service details and pricing when ready.</Placeholder>
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => {
                const photo = photos[index];
                return (
                  <article className="service-card reveal" key={service.name}>
                    <div className="service-card-image">
                      {photo ? (
                        <img src={photo.thumbnail} alt={photo.alt} loading="lazy" />
                      ) : (
                        <PhotoPlaceholder label="Add a service photo" />
                      )}
                      <span className="service-number">0{index + 1}</span>
                    </div>
                    <div className="service-card-content">
                      <div>
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                      </div>
                      <div className="service-price">
                        <span>{service.price}</span>
                        <a
                          href={whatsappLink(
                            `Hello EPIK WRAPS, please send me details about ${service.name.toLowerCase()}.`,
                          )}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Enquire about ${service.name}`}
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="services-note reveal">
              <span className="gold-line" />
              Pricing is not listed yet. Contact EPIK WRAPS for an enquiry.
            </p>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-width">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">03 — Selected projects</p>
                <h2>Made to be seen.</h2>
              </div>
              {photos.length > 1 && (
                <div className="gallery-controls">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => {
                      const next = (galleryIndex - 1 + photos.length) % photos.length;
                      setGalleryIndex(next);
                      const container = galleryRef.current;
                      const card = container?.children.item(next) as HTMLElement | null;
                      if (container && card) {
                        container.scrollTo({
                          left: card.offsetLeft - container.offsetLeft,
                          behavior: "smooth",
                        });
                      }
                    }}
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => {
                      const next = (galleryIndex + 1) % photos.length;
                      setGalleryIndex(next);
                      const container = galleryRef.current;
                      const card = container?.children.item(next) as HTMLElement | null;
                      if (container && card) {
                        container.scrollTo({
                          left: card.offsetLeft - container.offsetLeft,
                          behavior: "smooth",
                        });
                      }
                    }}
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
            {photos.length > 0 ? (
              <div className="gallery-track" ref={galleryRef}>
                {photos.map((photo, index) => (
                  <button
                    className="gallery-item"
                    type="button"
                    key={photo.id}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open photo: ${photo.alt}`}
                  >
                    <img src={photo.thumbnail} alt={photo.alt} loading="lazy" />
                    <span className="gallery-item-open">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="gallery-empty reveal">
                <PhotoPlaceholder label="Add project photos to show your work here" />
                <p>
                  Add each full-size image and its smaller thumbnail to{" "}
                  <code>src/assets/photos</code> as <code>name.webp</code> and{" "}
                  <code>name-small.webp</code>.
                </p>
              </div>
            )}
            <div className="gallery-footer">
              <span>
                {photos.length
                  ? `${String(galleryIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`
                  : "EPIK WRAPS"}
              </span>
              <span className="gallery-progress">
                <i
                  style={{
                    width: `${photos.length ? ((galleryIndex + 1) / photos.length) * 100 : 0}%`,
                  }}
                />
              </span>
              <span>CAPE TOWN</span>
            </div>
          </div>
        </section>

        <section className="reasons-section section-pad">
          <div className="page-width reasons-layout">
            <div className="reasons-intro reveal">
              <p className="eyebrow">04 — The EPIK difference</p>
              <h2>Why choose us?</h2>
              <p className="muted-copy">
                <Placeholder>Share what sets EPIK WRAPS apart.</Placeholder>
              </p>
            </div>
            <div className="reason-list">
              {reasons.map((reason, index) => (
                <article className="reason-item reveal" key={reason.title}>
                  <span className="reason-index">0{index + 1}</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>
                      <Placeholder>{reason.detail}</Placeholder>
                    </p>
                  </div>
                  <Check className="reason-check" size={18} strokeWidth={1.4} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews-section">
          <div className="page-width reviews-inner reveal">
            <p className="eyebrow eyebrow-light">05 — Kind words</p>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <h2>Good work deserves to be shared.</h2>
            <p className="review-placeholder">
              <Placeholder>Add a real customer review here when you have one to share.</Placeholder>
            </p>
            <span className="review-source">CUSTOMER REVIEWS</span>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width">
            <div className="section-heading contact-heading reveal">
              <div>
                <p className="eyebrow">06 — Start a conversation</p>
                <h2>Let’s talk wraps.</h2>
              </div>
              <p className="section-heading-note">Tell us what you have in mind.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-details reveal">
                <a className="contact-detail" href={`tel:${site.phoneLink}`}>
                  <span className="contact-icon">
                    <Phone size={18} />
                  </span>
                  <span>
                    <small>Call or WhatsApp</small>
                    <strong>{site.phone}</strong>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a className="contact-detail" href={`mailto:${site.email}`}>
                  <span className="contact-icon">
                    <Mail size={18} />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong>{site.email}</strong>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="contact-detail"
                  href="https://maps.google.com/?q=36+Enterprise+Way,+Cape+Town,+7441,+South+Africa"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <small>Visit us</small>
                    <strong>{site.address}</strong>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <div className="contact-social">
                  <span>Follow EPIK WRAPS</span>
                  <SocialLinks />
                </div>
                <div className="contact-hours">
                  <Clock3 size={15} />
                  <Placeholder>Add business hours here</Placeholder>
                </div>
              </div>

              <form className="contact-form reveal" onSubmit={submitEnquiry}>
                <div className="form-heading">
                  <h3>Send an enquiry</h3>
                  <p>Your message will open in WhatsApp, ready to send.</p>
                </div>
                <div className="form-row">
                  <label>
                    Your name <span>*</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Name"
                      required
                    />
                  </label>
                  <label>
                    Phone number
                    <input type="tel" name="phone" autoComplete="tel" placeholder="+27" />
                  </label>
                </div>
                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Service
                  <select name="service" defaultValue="">
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.name}>{service.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Your message <span>*</span>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us a little about your vehicle and what you have in mind."
                    required
                  />
                </label>
                <button className="button button-dark form-submit" type="submit">
                  <MessageCircle size={16} /> Continue to WhatsApp <ArrowUpRight size={16} />
                </button>
                {formSent && (
                  <p className="form-confirmation" role="status">
                    WhatsApp is opening with your enquiry. Press send there to contact EPIK WRAPS.
                  </p>
                )}
              </form>
            </div>

            <div className="map-frame reveal">
              <iframe
                title="Map to EPIK WRAPS at 36 Enterprise Way, Cape Town"
                src="https://maps.google.com/maps?q=36%20Enterprise%20Way%2C%20Cape%20Town%2C%207441%2C%20South%20Africa&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.google.com/?q=36+Enterprise+Way,+Cape+Town,+7441,+South+Africa"
                target="_blank"
                rel="noreferrer"
                className="map-link"
              >
                Open in Google Maps <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>Vehicle wraps · Cape Town</p>
          </div>
          <div className="footer-nav">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <SocialLinks />
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} EPIK WRAPS</span>
          <a href="#home">Back to top ↑</a>
          <span>CAPE TOWN, SOUTH AFRICA</span>
        </div>
      </footer>

      <WhatsAppButton floating />

      {lightboxPhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo: ${lightboxPhoto.alt}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo"
          >
            <X size={22} />
          </button>
          {photos.length > 1 && (
            <button
              className="lightbox-arrow lightbox-prev"
              type="button"
              onClick={() => moveLightbox(-1)}
              aria-label="Previous photo"
            >
              <ArrowLeft size={21} />
            </button>
          )}
          <img src={lightboxPhoto.full} alt={lightboxPhoto.alt} />
          {photos.length > 1 && (
            <button
              className="lightbox-arrow lightbox-next"
              type="button"
              onClick={() => moveLightbox(1)}
              aria-label="Next photo"
            >
              <ArrowRight size={21} />
            </button>
          )}
          <p>{lightboxPhoto.alt}</p>
        </div>
      )}
    </>
  );
}
