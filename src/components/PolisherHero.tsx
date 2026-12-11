import { useEffect, useRef } from "react";
import { mountPolisherHero } from "@/lib/polisher-hero-scene";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { BackToTop } from "./BackToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { POLISHER_DETAILS } from "@/lib/polisher-details";

export function PolisherHero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return mountPolisherHero(ref.current);
  }, []);

  return (
    <div ref={ref} className="ph-root">
      <div className="ph-pin">
        <div className="ph-track" id="ph-track" aria-hidden="true" />
        <div className="ph-view">
          <canvas
            id="ph-gl"
            aria-label="A 3D spiral dental polisher with a slowly spinning head in a soft sage sky, with giant words wrapping around it"
          />
          <a className="ph-logo" href="#" aria-label="OTO">
            <Logo />
          </a>
          <div className="ph-ui">
            <nav className="ph-links" aria-label="Main">
              <Link to="/products">Products</Link>
              <a href="#ph-foot">Contact</a>
            </nav>
            <div className="ph-cap">
              <p id="ph-c1">
                Diamond spiral polishing discs for composite <br />
                Medium for pre-polishing · Fine for high gloss
              </p>
              <p id="ph-c2" style={{ opacity: 0 }}>
                Flexible spiral fins reach into <br />
                embrasures and contact points
              </p>
            </div>
            <p className="ph-panel ph-p1" id="ph-p1">
              <strong>Fine · Final polishing</strong>
              {POLISHER_DETAILS.Fine.hero}
            </p>
            <p className="ph-panel ph-p2" id="ph-p2">
              <strong>Medium · Pre-polishing</strong>
              {POLISHER_DETAILS.Medium.hero}
            </p>
            <BackToTop />
          </div>
          <div className="ph-veil" aria-hidden="true" />
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
