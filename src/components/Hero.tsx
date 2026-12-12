import React from "react";
import {
  TECTRIAD_ORG,
  TECTRIAD_OFFERINGS,
} from "../data/triadData";
import type { TriadBrandId } from "../types";
import {
  TectriadLogo,
  OfferingBrandIcon,
  PlayIcon,
  ArrowRightIcon,
} from "./Icons";

interface HeroProps {
  selectedBrandId: TriadBrandId;
  onSelectOffering: (brandId: TriadBrandId) => void;
}

export const Hero: React.FC<HeroProps> = ({
  selectedBrandId,
  onSelectOffering,
}) => {
  return (
    <section className="hero-section" id="hero">
      <div className="container hero-content-grid">
        <div className="hero-text-block">
          <div className="badge badge-primary hero-badge">
            <span className="hero-badge-brand">
              <span className="pulsing-dot" aria-hidden="true" />
              <span>{TECTRIAD_ORG.name}</span>
            </span>
            <span className="hero-badge-sep" aria-hidden="true">
              •
            </span>
            <span className="hero-badge-founders">
              <span className="founder-inline-name">Rajarathinam&nbsp;M</span>,{" "}
              <span className="founder-inline-name">Gowtham&nbsp;M</span> &amp;{" "}
              <span className="founder-inline-name">Gary&nbsp;A</span>
            </span>
          </div>

          <h1 className="hero-title">
            {TECTRIAD_ORG.headlinePrefix}{" "}
            <span className="gradient-text">{TECTRIAD_ORG.headlineAccent}</span>
          </h1>

          <p className="hero-description">{TECTRIAD_ORG.description}</p>

          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">
              <span>Explore Products &amp; Services</span>
            </a>
            <a href="#videos" className="btn btn-secondary">
              <PlayIcon size={16} />
              <span>Watch Coding Masterclasses</span>
            </a>
          </div>
        </div>

        {/* Visual Tectriad Organizational Hierarchy Pattern */}
        <div
          className="triad-architecture"
          aria-label="Tectriad founding team and products & services structure"
        >
          {/* Top Node: The Founding Triad (Rajarathinam M, Gowtham M & Gary A) */}
          <div className="triad-parent-node glass-card">
            <div className="triad-parent-head">
              <div className="triad-parent-emblem">
                <TectriadLogo size={30} />
              </div>
              <div className="triad-parent-copy">
                <span className="triad-parent-name">{TECTRIAD_ORG.name}</span>
              </div>
            </div>
          </div>

          {/* Architectural Connector Lines branching into Products & Services */}
          <div className="triad-connectors" aria-hidden="true">
            <svg
              viewBox="0 0 1000 48"
              preserveAspectRatio="none"
              className="triad-connector-svg"
            >
              <line
                x1="500"
                y1="0"
                x2="500"
                y2="24"
                vectorEffect="non-scaling-stroke"
                className="triad-line-stem"
              />
              <line
                x1="100"
                y1="24"
                x2="900"
                y2="24"
                vectorEffect="non-scaling-stroke"
                className="triad-line-rail"
              />
              <line
                x1="100"
                y1="24"
                x2="100"
                y2="48"
                vectorEffect="non-scaling-stroke"
                className="triad-line-drop triad-drop-cinder"
              />
              <line
                x1="300"
                y1="24"
                x2="300"
                y2="48"
                vectorEffect="non-scaling-stroke"
                className="triad-line-drop triad-drop-callora"
              />
              <line
                x1="500"
                y1="24"
                x2="500"
                y2="48"
                vectorEffect="non-scaling-stroke"
                className="triad-line-drop triad-drop-xpense"
              />
              <line
                x1="700"
                y1="24"
                x2="700"
                y2="48"
                vectorEffect="non-scaling-stroke"
                className="triad-line-drop triad-drop-streako"
              />
              <line
                x1="900"
                y1="24"
                x2="900"
                y2="48"
                vectorEffect="non-scaling-stroke"
                className="triad-line-drop triad-drop-ethics"
              />
            </svg>
            <span className="triad-connector-label">
              {TECTRIAD_ORG.offeringsLabel}
            </span>
          </div>

          {/* Compact Quick-Jump Index Strip for Offerings */}
          <ul className="triad-quick-rail" aria-label="Jump to an ecosystem project">
            {TECTRIAD_OFFERINGS.map((offering) => {
              const isSelected = offering.id === selectedBrandId;
              return (
                <li key={offering.id} className="triad-quick-item">
                  <button
                    type="button"
                    onClick={() => onSelectOffering(offering.id)}
                    aria-pressed={isSelected}
                    className={`triad-quick-chip glass-card brand-theme-${offering.id} ${
                      isSelected ? "is-active" : ""
                    }`}
                  >
                    <span
                      className={`triad-quick-icon brand-icon-${offering.id}`}
                    >
                      <OfferingBrandIcon brandId={offering.id} size={18} />
                    </span>
                    <span className="triad-quick-meta">
                      <span className="triad-quick-name">{offering.name}</span>
                      <span className="triad-quick-kind">
                        {offering.kind} • {offering.domainLabel}
                      </span>
                    </span>
                    <span className="triad-quick-arrow" aria-hidden="true">
                      <ArrowRightIcon size={14} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
