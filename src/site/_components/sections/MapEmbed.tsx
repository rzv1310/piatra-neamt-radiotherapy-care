import { useState } from "react";
import { clinic } from "../../_lib/clinic";
import { useCookieConsent } from "../layout/CookieConsent";

export function MapEmbed({ src, height }: { src: string; height?: number | string }) {
  const consent = useCookieConsent();
  const [adHocLoad, setAdHocLoad] = useState(false);
  const showIframe = consent === "accepted" || adHocLoad;

  /*
   * The iframe is positioned absolutely (inset replicates the old padding):
   * percentage heights can't resolve against a min-height-only parent, so a
   * plain h-full iframe collapses to the 150px iframe default on lg.
   * Gated behind cookie consent or explicit click so third-party Google Maps
   * requests never fire before user action (matching the privacy policy).
   */
  return (
    <div
      className={height === undefined
        ? "relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-sand shadow-soft lg:aspect-auto lg:h-full lg:min-h-[440px]"
        : "relative w-full shrink-0 overflow-hidden bg-sand"}
      style={height === undefined ? undefined : { height }}
    >
      {showIframe ? (
        <iframe
          src={src}
          title="Hartă - Radioterapie Piatra Neamț"
          className={height === undefined
            ? "absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] rounded-[0.9rem] border-0 transition-[filter] duration-500 hover:saturate-110"
            : "absolute inset-0 h-full w-full border-0"}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center transition-colors hover:bg-cream/60">
        <button
          type="button"
          onClick={() => setAdHocLoad(true)}
          aria-label="Încarcă harta Google"
          className="flex flex-col items-center gap-3 rounded-[9px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-deep"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-paper text-teal-deep shadow-soft">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </span>
          <span className="font-serif text-[20px] leading-tight text-ink">
            Încarcă harta Google
          </span>
        </button>
          <p className="max-w-[34ch] text-[13px] leading-5 text-muted">
            <a href={clinic.maps.address} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">{clinic.street}, {clinic.postalCode} {clinic.locality}</a>. Încărcarea hărții poate seta
            cookie-uri ale Google.
          </p>
        </div>
      )}
    </div>
  );
}
