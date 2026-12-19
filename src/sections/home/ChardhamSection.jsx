// @manual — hand-converted (behaviour of the original package filter <script>) + synced with CMS Packages
import { useMemo, useState } from 'react';
import { formatDuration, isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_TABS = [
  { filter: 'kedarnath', label: 'Kedarnath & Badrinath' },
  { filter: 'gangotri', label: 'Gangotri & Yamunotri' },
  { filter: 'complete', label: 'Complete Char Dham' },
  { filter: 'all', label: 'All Packages' },
];

const DEFAULT_PACKAGES = [
  {
    category: 'kedarnath',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop',
    alt: 'Kedarnath Himalayan mountains',
    badge: 'Popular',
    title: 'Kedarnath Yatra',
    duration: '◷ 5 Days / 4 Nights',
    description: 'Experience the divine blessings of Lord Shiva in the beautiful Himalayan mountains.',
  },
  {
    category: 'kedarnath',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&auto=format&fit=crop',
    alt: 'Badrinath mountain landscape',
    badge: 'Popular',
    title: 'Badrinath Yatra',
    duration: '◷ 4 Days / 3 Nights',
    description: 'Visit the sacred abode of Lord Vishnu surrounded by majestic mountains.',
  },
  {
    category: 'gangotri',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&auto=format&fit=crop',
    alt: 'Gangotri Himalayan landscape',
    badge: 'Special',
    title: 'Gangotri Yatra',
    duration: '◷ 4 Days / 3 Nights',
    description: 'Seek blessings at the sacred origin of the holy River Ganga.',
  },
  {
    category: 'gangotri',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop',
    alt: 'Snow covered Himalayan mountains',
    badge: 'Special',
    title: 'Yamunotri Yatra',
    duration: '◷ 3 Days / 2 Nights',
    description: 'Explore the holy Yamunotri temple and its beautiful surroundings.',
  },
  {
    category: 'complete',
    image: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=800&auto=format&fit=crop',
    alt: 'Himalayan mountain valley',
    badge: 'Complete Yatra',
    title: 'Complete Char Dham',
    duration: '◷ 12 Days / 11 Nights',
    description: 'Complete spiritual journey covering all four sacred Himalayan temples.',
  },
  {
    category: 'complete',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800&auto=format&fit=crop',
    alt: 'Beautiful mountain scenery',
    badge: 'Premium',
    title: 'Premium Char Dham',
    duration: '◷ 10 Days / 9 Nights',
    description: 'Enjoy a comfortable pilgrimage with premium accommodation and travel.',
  },
];

const normalize = (s) => (s || '').toLowerCase().trim();

/* "Book Your Char Dham Yatra": package cards filtered by the tabs. */
export default function ChardhamSection() {
  const cms = useCmsHome();
  const section = cms?.packagesSection;
  const [activeTab, setActiveTab] = useState('all');

  const packages = useMemo(() => {
    const cmsList = cms?.featuredPackages || [];
    if (cmsList.length > 0) {
      return cmsList.map((pkg, idx) => ({
        category: normalize(pkg.category || 'all'),
        image: isRealCmsMedia(pkg.image)
          ? resolveCmsMedia(pkg.image)
          : DEFAULT_PACKAGES[idx % DEFAULT_PACKAGES.length].image,
        alt: pkg.title,
        badge: pkg.badge || 'Popular',
        title: pkg.title,
        duration: pkg.duration ? `◷ ${formatDuration(pkg.duration)}` : '',
        description: pkg.shortDescription || DEFAULT_PACKAGES[idx % DEFAULT_PACKAGES.length].description,
      }));
    }
    return DEFAULT_PACKAGES;
  }, [cms]);

  const tabs = useMemo(() => {
    if (Array.isArray(section?.filterTabs) && section.filterTabs.length > 0) {
      return section.filterTabs.map((label) => ({
        filter: normalize(label),
        label,
      }));
    }
    return DEFAULT_TABS;
  }, [section]);

  return (
    <section className="chardham-section">
      {/* SECTION HEADING */}
      <div className="chardham-heading">
        <span className="chardham-subtitle">{section?.eyebrow || 'EXPLORE OUR PACKAGES'}</span>
        <h2>
          {section?.heading ? (
            section.heading
          ) : (
            <>
              Book Your <span>Char Dham Yatra</span>
            </>
          )}
        </h2>
        <p>
          {section?.subheading ||
            'Discover divine destinations, scenic Himalayan journeys and memorable pilgrimage experiences.'}
        </p>
      </div>
      {/* FILTER TABS */}
      <div className="chardham-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.filter}
            className={tab.filter === activeTab ? 'chardham-tab active' : 'chardham-tab'}
            data-filter={tab.filter}
            onClick={() => setActiveTab(tab.filter)}
          >
            {' '}{tab.label}{' '}
          </button>
        ))}
      </div>
      {/* PACKAGE CARDS */}
      <div className="chardham-cards">
        {packages.map((pkg, idx) => (
          <PackageCard
            key={`${pkg.title}-${idx}`}
            {...pkg}
            hidden={activeTab !== 'all' && pkg.category !== activeTab && !pkg.category.includes(activeTab)}
          />
        ))}
      </div>
    </section>
  );
}

function PackageCard({ category, image, alt, badge, title, duration, description, hidden }) {
  return (
    <div className={hidden ? 'dham-card hidden' : 'dham-card'} data-category={category}>
      <div className="dham-image">
        <img src={image} alt={alt} loading="lazy" />{' '}
        <span className="dham-badge">{badge}</span>
        <div className="dham-overlay">
          <span>Explore Destination</span> <span className="explore-arrow">↗</span>
        </div>
      </div>
      <div className="dham-content">
        <h3>{title}</h3>
        <div className="dham-info">
          <span>{duration}</span> <span>2026</span>
        </div>
        <p className="dham-description">{description}</p>
        <div className="dham-bottom">
          <span>Uttarakhand, India</span> <span className="dham-icon">✦</span>
        </div>
      </div>
    </div>
  );
}
