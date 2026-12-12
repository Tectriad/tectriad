import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS_DATA } from '../data/productsData';
import type { OfferingFilter } from '../pages/HomePage';
import type { ProductFeature, TriadBrandId } from '../types';
import {
  OfferingBrandIcon,
  GlobeIcon,
  GooglePlayIcon,
  AppleIcon,
  YouTubeIcon,
  ExternalLinkIcon,
  CheckCircleIcon,
  GitHubIcon,
  GitPullRequestIcon,
  TerminalIcon,
  CopyIcon,
  ArrowRightIcon,
} from './Icons';

interface ProductsSectionProps {
  selectedBrandId: TriadBrandId;
  activeFilter: OfferingFilter;
  onSelectBrand: (brandId: TriadBrandId) => void;
  onFilterChange: (filter: OfferingFilter) => void;
}

const FILTER_OPTIONS: { key: OfferingFilter; label: string }[] = [
  { key: 'all', label: 'All Offerings' },
  { key: 'Open Source', label: 'Open Source' },
  { key: 'Product', label: 'Consumer Apps' },
  { key: 'Service', label: 'Education' },
];

function renderFeatureIcon(icon: ProductFeature['icon']) {
  const shared = {
    width: 15,
    height: 15,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'lightning':
      return (
        <svg {...shared}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...shared}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...shared}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...shared}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case 'flame':
      return (
        <svg {...shared}>
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...shared}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'award':
      return (
        <svg {...shared}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...shared}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  selectedBrandId,
  activeFilter,
  onSelectBrand,
  onFilterChange,
}) => {
  const baseId = useId();
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const tabRefs = useRef<Partial<Record<TriadBrandId, HTMLButtonElement | null>>>({});
  const panelsStackRef = useRef<HTMLDivElement | null>(null);

  const visibleProducts =
    activeFilter === 'all'
      ? PRODUCTS_DATA
      : PRODUCTS_DATA.filter((item) => item.kind === activeFilter);

  const activeBrandId = visibleProducts.some((p) => p.brandId === selectedBrandId)
    ? selectedBrandId
    : (visibleProducts[0]?.brandId ?? PRODUCTS_DATA[0].brandId);

  // Sync horizontal scroll tabstrip so the selected tab stays visible on touch/small screens
  useEffect(() => {
    const activeTabEl = tabRefs.current[activeBrandId];
    if (!activeTabEl) return;
    if (window.matchMedia('(max-width: 980px)').matches) {
      activeTabEl.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'smooth',
      });
    }
  }, [activeBrandId]);

  // Support browser Find-in-Page (`beforematch`) across hidden="until-found" tab panels
  useEffect(() => {
    const stackEl = panelsStackRef.current;
    if (!stackEl) return;

    const handleBeforeMatch = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const panelEl = target.closest<HTMLElement>('[data-brand-panel]');
      const matchedBrand = panelEl?.dataset.brandPanel as TriadBrandId | undefined;
      if (matchedBrand) {
        onFilterChange('all');
        onSelectBrand(matchedBrand);
      }
    };

    stackEl.addEventListener('beforematch', handleBeforeMatch);
    return () => stackEl.removeEventListener('beforematch', handleBeforeMatch);
  }, [onFilterChange, onSelectBrand]);

  const handleCopyInstall = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCommand(cmd);
      window.setTimeout(() => {
        setCopiedCommand((current) => (current === cmd ? null : current));
      }, 2200);
    } catch {
      setCopiedCommand(null);
    }
  };

  const handleFilterSelect = (filterKey: OfferingFilter) => {
    onFilterChange(filterKey);
    const nextList =
      filterKey === 'all'
        ? PRODUCTS_DATA
        : PRODUCTS_DATA.filter((item) => item.kind === filterKey);
    if (!nextList.some((p) => p.brandId === selectedBrandId) && nextList[0]) {
      onSelectBrand(nextList[0].brandId);
    }
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const total = visibleProducts.length;
    if (total <= 1) return;

    let nextIndex: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % total;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + total) % total;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextProduct = visibleProducts[nextIndex];
    if (nextProduct) {
      onSelectBrand(nextProduct.brandId);
      tabRefs.current[nextProduct.brandId]?.focus();
    }
  };

  return (
    <section className="section-wrapper projects-section" id="products">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="badge badge-primary">Interactive Ecosystem Explorer</span>
          </div>
          <h2>
            Our Ecosystem Under{' '}
            <span className="gradient-text">Tectriad</span>
          </h2>
          <p>
            Select any open-source project, software product, or learning initiative to inspect
            capabilities, installation commands, and direct links.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="showcase-filter-bar" role="group" aria-label="Filter ecosystem by category">
          {FILTER_OPTIONS.map((option) => {
            const count =
              option.key === 'all'
                ? PRODUCTS_DATA.length
                : PRODUCTS_DATA.filter((p) => p.kind === option.key).length;
            const isPressed = activeFilter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={isPressed}
                onClick={() => handleFilterSelect(option.key)}
                className={`showcase-filter-pill ${isPressed ? 'is-active' : ''}`}
              >
                <span>{option.label}</span>
                <span className="showcase-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Master-Detail Interactive Split Showcase */}
        <div className="ecosystem-explorer">
          {/* Left Selector Rail / Mobile Horizontal Tablist */}
          <div
            role="tablist"
            aria-label="Tectriad projects and products"
            className="showcase-tablist"
          >
            {visibleProducts.map((product, index) => {
              const isSelected = product.brandId === activeBrandId;
              const tabId = `${baseId}-tab-${product.brandId}`;
              return (
                <button
                  key={product.id}
                  ref={(el) => {
                    tabRefs.current[product.brandId] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectBrand(product.brandId)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`showcase-tab brand-theme-${product.brandId}`}
                >
                  <span className={`showcase-tab-icon brand-icon-${product.brandId}`}>
                    <OfferingBrandIcon brandId={product.brandId} size={19} />
                  </span>
                  <span className="showcase-tab-copy">
                    <span className="showcase-tab-title">{product.name}</span>
                    <span className="showcase-tab-sub">{product.category}</span>
                  </span>
                  <span className={`showcase-tab-kind brand-chip-${product.brandId}`}>
                    {product.kind}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Stage (Shared Grid Cell for Clean Find-in-Page Support) */}
          <div ref={panelsStackRef} className="showcase-panels-stack">
            {visibleProducts.map((product) => {
              const isSelected = product.brandId === activeBrandId;
              const tabId = `${baseId}-tab-${product.brandId}`;
              return (
                <div
                  key={product.id}
                  id={`product-${product.brandId}`}
                  data-brand-panel={product.brandId}
                  role="tabpanel"
                  aria-labelledby={tabId}
                  tabIndex={isSelected ? 0 : undefined}
                  hidden={isSelected ? undefined : ('until-found' as unknown as boolean)}
                  className="showcase-tabpanel"
                >
                  <article className={`glass-card showcase-detail-card brand-theme-${product.brandId}`}>
                    <header className="showcase-detail-header">
                      <div className="ecosystem-brand-row">
                        <div className={`project-icon-box brand-icon-${product.brandId}`}>
                          <OfferingBrandIcon brandId={product.brandId} size={26} />
                        </div>
                        <div className="project-title-group">
                          <div className="project-badge-row">
                            <span className={`badge badge-brand-${product.brandId}`}>
                              {product.kind} • {product.status}
                            </span>
                            <span className="badge-platform-tag">{product.platforms}</span>
                          </div>
                          <h3 className="showcase-detail-title">{product.name}</h3>
                        </div>
                      </div>
                      <p className={`project-tagline-text brand-text-${product.brandId}`}>
                        {product.tagline}
                      </p>
                    </header>

                    <div className="showcase-detail-body">
                      <p className="project-description-text">{product.description}</p>

                      {product.installCommand && (
                        <div
                          className="project-install-widget"
                          role="region"
                          aria-label="Terminal install snippet"
                        >
                          <span className="project-install-icon" aria-hidden="true">
                            <TerminalIcon size={14} />
                          </span>
                          <code className="project-install-code">{product.installCommand}</code>
                          <button
                            type="button"
                            className="project-install-copy-btn"
                            onClick={() => handleCopyInstall(product.installCommand!)}
                            aria-label={
                              copiedCommand === product.installCommand
                                ? 'Copied install command to clipboard'
                                : `Copy ${product.installCommand} to clipboard`
                            }
                            title="Copy install command"
                          >
                            {copiedCommand === product.installCommand ? (
                              <>
                                <CheckCircleIcon size={13} />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <CopyIcon size={13} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      <ul className="showcase-feature-grid">
                        {product.features.map((feat) => (
                          <li key={feat.title} className="ecosystem-feature-item">
                            <span className={`ecosystem-feat-icon brand-text-${product.brandId}`}>
                              {renderFeatureIcon(feat.icon)}
                            </span>
                            <div className="ecosystem-feat-copy">
                              <strong className="ecosystem-feat-title">{feat.title}</strong>
                              <span className="ecosystem-feat-desc">{feat.description}</span>
                            </div>
                          </li>
                        ))}
                      </ul>

                      <div className="showcase-meta-strip">
                        <div className="ecosystem-stats-pair">
                          {product.stats.map((stat) => (
                            <div key={stat.label} className="ecosystem-stat-box">
                              <span className="ecosystem-stat-label">{stat.label}</span>
                              <strong className="ecosystem-stat-value">{stat.value}</strong>
                            </div>
                          ))}
                        </div>

                        <div className="project-pills-row">
                          {product.highlights.map((item) => (
                            <span key={item} className="project-pill">
                              <span className={`project-pill-icon brand-text-${product.brandId}`}>
                                <CheckCircleIcon size={12} />
                              </span>
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <footer className="showcase-detail-footer">
                      {product.websiteUrl && (
                        <a
                          href={product.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn btn-brand-${product.brandId} showcase-primary-cta`}
                        >
                          <GlobeIcon size={16} />
                          <span>{product.websiteLabel || `Open ${product.name}`}</span>
                          <ExternalLinkIcon size={14} />
                        </a>
                      )}

                      {product.internalHref &&
                        (product.internalHref.startsWith('/') ? (
                          <Link
                            to={product.internalHref}
                            className={`btn btn-brand-${product.brandId} showcase-primary-cta`}
                          >
                            <span>{product.internalLabel}</span>
                          </Link>
                        ) : (
                          <a
                            href={product.internalHref}
                            className={`btn btn-brand-${product.brandId} showcase-primary-cta`}
                          >
                            <span>{product.internalLabel}</span>
                          </a>
                        ))}

                      {product.githubUrl && (
                        <a
                          href={product.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <GitHubIcon size={15} />
                          <span>GitHub</span>
                          <ExternalLinkIcon size={12} />
                        </a>
                      )}

                      {product.contributingUrl && (
                        <a
                          href={product.contributingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <GitPullRequestIcon size={15} />
                          <span>Contribute</span>
                          <ExternalLinkIcon size={12} />
                        </a>
                      )}

                      {product.playStoreUrl && (
                        <a
                          href={product.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <GooglePlayIcon size={15} />
                          <span>Google Play</span>
                        </a>
                      )}

                      {product.appStoreUrl && (
                        <a
                          href={product.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <AppleIcon size={15} />
                          <span>App Store</span>
                        </a>
                      )}

                      {product.externalActionUrl && (
                        <a
                          href={product.externalActionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <YouTubeIcon size={15} />
                          <span>{product.externalActionLabel}</span>
                          <ExternalLinkIcon size={13} />
                        </a>
                      )}
                    </footer>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dedicated Open Source Contributions Hub */}
        <div className="open-source-hub glass-card" id="contributions">
          <div className="open-source-hub-header">
            <div className="open-source-hub-badge-row">
              <span className="badge badge-brand-cinder-ui">
                Open Source Community
              </span>
              <span className="badge badge-brand-callora">
                2 Active Repos
              </span>
              <span className="open-source-tag">MIT License</span>
              <span className="open-source-tag">TypeScript &amp; Go</span>
              <span className="open-source-tag">Zero Emojis</span>
            </div>
            <h3>Contribute to Tectriad Open Source (Cinder UI &amp; Callora)</h3>
            <p>
              Both Cinder UI and Callora are MIT-licensed open source projects maintained under
              Tectriad. Build accessible React primitives and IconForge vectors in Cinder, or
              extend multi-framework OpenAPI scanners and API Studio workflows in Callora.
            </p>
          </div>

          <div className="open-source-steps-grid">
            <div className="open-source-step-card">
              <span className="step-number">01 • UI</span>
              <h4>Cinder UI &amp; IconForge</h4>
              <p>
                Work with <code>@tec-triad/cinder-ui</code> and <code>iconforge-react</code>. Keep
                modules under 500 lines, use explicit TypeScript interfaces, and zero emojis.
              </p>
            </div>

            <div className="open-source-step-card">
              <span className="step-number">02 • API</span>
              <h4>Callora Studio &amp; CLI</h4>
              <p>
                Extend <code>Tectriad/callora</code> route scanners for Go, Spring Boot, Express,
                NestJS, FastAPI, or enhance the split OpenAPI <code>ui/</code> workspace.
              </p>
            </div>

            <div className="open-source-step-card">
              <span className="step-number">03 • DEV</span>
              <h4>Fork &amp; Create a Branch</h4>
              <p>
                Clone <code>Tectriad/cinder</code> or <code>Tectriad/callora</code>, cut a focused
                feature branch (e.g. <code>feature/scanner-rule</code>), and verify locally.
              </p>
            </div>

            <div className="open-source-step-card">
              <span className="step-number">04 • PR</span>
              <h4>Pull Request &amp; Review</h4>
              <p>
                Open your PR against <code>main</code>. Rajarathinam M, Gowtham M, and Gary A
                review issues, feature requests, and community pull requests actively.
              </p>
            </div>
          </div>

          <div className="open-source-hub-actions">
            <a
              href="https://github.com/Tectriad/cinder"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand-cinder-ui"
            >
              <GitHubIcon size={16} />
              <span>Cinder Repository</span>
              <ExternalLinkIcon size={14} />
            </a>
            <a
              href="https://github.com/Tectriad/callora"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand-callora"
            >
              <GitHubIcon size={16} />
              <span>Callora Repository</span>
              <ExternalLinkIcon size={14} />
            </a>
            <a
              href="https://github.com/Tectriad/cinder/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitPullRequestIcon size={16} />
              <span>Cinder Contribution Guide</span>
              <ExternalLinkIcon size={14} />
            </a>
            <a
              href="https://callora.tectriad.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GlobeIcon size={16} />
              <span>Callora API Studio</span>
              <ArrowRightIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
