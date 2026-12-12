import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ProductsSection } from '../components/ProductsSection';
import { YouTubeSection } from '../components/YouTubeSection';
import { MissionSection } from '../components/MissionSection';
import { DiscussCtaBanner } from '../components/DiscussCtaBanner';
import { PRODUCTS_DATA } from '../data/productsData';
import type { OfferingKind, TriadBrandId } from '../types';

export type OfferingFilter = 'all' | OfferingKind;

interface HomePageProps {
  onOpenVideoModal: (videoId: string, videoTitle: string) => void;
}

function resolveBrandFromHash(hash: string): TriadBrandId | null {
  if (!hash.startsWith('#product-')) {
    return null;
  }
  const candidate = hash.slice('#product-'.length) as TriadBrandId;
  return PRODUCTS_DATA.some((p) => p.brandId === candidate) ? candidate : null;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenVideoModal }) => {
  const { hash } = useLocation();
  const [lastHash, setLastHash] = useState(hash);
  const [selectedBrandId, setSelectedBrandId] = useState<TriadBrandId>(
    () => resolveBrandFromHash(hash) ?? 'cinder-ui'
  );
  const [activeFilter, setActiveFilter] = useState<OfferingFilter>('all');

  if (hash !== lastHash) {
    setLastHash(hash);
    const hashBrand = resolveBrandFromHash(hash);
    if (hashBrand) {
      setActiveFilter('all');
      setSelectedBrandId(hashBrand);
    }
  }

  const handleSelectFromHero = (brandId: TriadBrandId) => {
    setActiveFilter('all');
    setSelectedBrandId(brandId);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const explorerEl = document.getElementById('products');
    if (explorerEl) {
      explorerEl.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <Hero
        selectedBrandId={selectedBrandId}
        onSelectOffering={handleSelectFromHero}
      />
      <ProductsSection
        selectedBrandId={selectedBrandId}
        activeFilter={activeFilter}
        onSelectBrand={setSelectedBrandId}
        onFilterChange={setActiveFilter}
      />
      <YouTubeSection onOpenVideoModal={onOpenVideoModal} previewLimit={6} />
      <MissionSection />
      <DiscussCtaBanner />
    </>
  );
};
