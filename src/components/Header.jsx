import { useCallback, useEffect, useRef, useState } from 'react';
import NavAnchor from './NavAnchor.jsx';
import BrochureModal from './BrochureModal.jsx';
import { NAVIGATION, SEARCH_SUGGESTIONS, FEATURED_TOURS } from '../data/navigation.jsx';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../cms/useCmsHome.js';

/*
 * Site header: top bar, logo, search, featured categories, desktop navigation
 * and mobile menu. The original site used two navigation layouts; pick one with
 * `nav` ("packages" is the current one, "yatra" the one on the older pages).
 */
export default function Header({ nav = 'packages' }) {
  const { logoTo, menu, mobile } = NAVIGATION[nav];
  const cms = useCmsHome();
  const settings = cms?.siteSettings;
  const phone = settings?.phone || '+917500311774';
  const logoSrc = isRealCmsMedia(settings?.logo) ? resolveCmsMedia(settings.logo) : '/images/LOGO - 2.png';
  const [menuOpen, setMenuOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openBrochure = useCallback(() => {
    setMenuOpen(false);
    setBrochureOpen(true);
  }, []);
  const closeBrochure = useCallback(() => setBrochureOpen(false), []);

  return (
    <header className="header">
      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-content">
          <NavAnchor to="/complete_chardham.html"> Char Dham Yatra </NavAnchor>{' '}
          <span className="topbar-divider">|</span>{' '}
          <NavAnchor to="/keder_badri.html"> Do Dham </NavAnchor>{' '}
          <span className="topbar-divider">|</span>{' '}
          <a href="reviews.html"> Traveller Reviews </a>{' '}
          <span className="topbar-divider">|</span>{' '}
          <a href={`tel:${phone}`} className="phone-number">
            {' '}
            <svg className="phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3 a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91 a16 16 0 0 0 6 6l1.27-1.27 a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 A2 2 0 0 1 22 16.92z" />
            </svg>{' '}
            {phone}{' '}
          </a>
        </div>
      </div>

      <MainHeader
        logoTo={logoTo}
        logoSrc={logoSrc}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
      />

      {/* DESKTOP NAVIGATION */}
      <nav className="navbar">
        <div className="nav-menu">
          {menu.map((item) => (
            <div className="nav-item" key={item.label}>
              <NavAnchor to={item.to} href={item.href} className="nav-link">
                {' '}{item.label}{' '}
                {item.links && <span className="nav-arrow"></span>}{' '}
              </NavAnchor>
              {item.links && (
                <div className="dropdown">
                  <div className="dropdown-title">{item.title}</div>
                  {item.links.map((link) => (
                    <NavAnchor key={link.label} to={link.to} href={link.href}> {link.label} </NavAnchor>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="nav-actions">
          <button type="button" className="download-brochure-btn" onClick={openBrochure}>
            DOWNLOAD BROCHURE
          </button>
          <a href="#" className="book-expert"> BOOK YOUR YATRA </a>
        </div>
      </nav>

      {/* MOBILE MENU (opened by the toggle inside MainHeader) */}
      <MobileMenu links={mobile} open={menuOpen} onClose={closeMenu} onOpenBrochure={openBrochure} />

      <BrochureModal open={brochureOpen} onClose={closeBrochure} />
    </header>
  );
}

function MainHeader({ logoTo, logoSrc = '/images/LOGO - 2.png', menuOpen, onToggleMenu }) {
  return (
    <div className="main-header">
      {/* LOGO */}
      <NavAnchor to={logoTo === '/' ? '/' : undefined} href={logoTo === '/' ? undefined : logoTo} className="logo">
        {' '}<img src={logoSrc} alt="Char Dham Yatra Logo" />{' '}
      </NavAnchor>{' '}

      <SearchBox />

      {/* FEATURED CATEGORIES */}
      <div className="featured-tours">
        {FEATURED_TOURS.map((tour) => (
          <div className="feature-item" key={tour.title}>
            <div className="feature-icon">{tour.icon}</div>
            <div className="feature-content">
              <div className="feature-title">{tour.title}</div>
              <div className="feature-subtitle">{tour.subtitle}</div>
            </div>
            {tour.badge && <span className="new-badge"> {tour.badge} </span>}
          </div>
        ))}
      </div>

      {/* MOBILE BUTTON */}
      <button
        className={menuOpen ? 'mobile-toggle active' : 'mobile-toggle'}
        id="mobileToggle"
        aria-label="Open Menu"
        onClick={(e) => {
          // like the original: a toggle click must not reach the document "click outside" handlers
          e.stopPropagation();
          onToggleMenu();
        }}
      >
        {' '}<span></span> <span></span> <span></span>{' '}
      </button>
    </div>
  );
}

function MobileMenu({ links, open, onClose, onOpenBrochure }) {
  const menuRef = useRef(null);

  // close when clicking anywhere outside the menu (toggle clicks never get here)
  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) onClose();
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [onClose]);

  return (
    <div className={open ? 'mobile-menu active' : 'mobile-menu'} id="mobileMenu" ref={menuRef}>
      {links.map((link) => (
        <NavAnchor key={link.label} to={link.to} href={link.href} className="mobile-link">
          {' '}{link.label}{' '}
          {link.arrow && <span className="mobile-arrow">{link.arrow}</span>}{' '}
        </NavAnchor>
      ))}{' '}
      <button type="button" className="mobile-brochure" onClick={onOpenBrochure}>
        DOWNLOAD BROCHURE
      </button>
      <a href="#" className="mobile-book"> BOOK YOUR YATRA </a>
    </div>
  );
}

function SearchBox() {
  const [value, setValue] = useState('');
  // the text last typed; null until the first keystroke (no item is filtered before that)
  const [filter, setFilter] = useState(null);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // close the suggestions when clicking outside the search
  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const isVisible = (item) => filter === '' || item.toLowerCase().includes(filter);

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <div className="search-box">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="11" cy="11" r="7" /> <path d="m20 20-4-4" />
        </svg>{' '}
        <input
          type="text"
          className="search-input"
          id="searchInput"
          placeholder={'Search "Kedarnath Yatra"'}
          autoComplete="off"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setValue(e.target.value);
            setFilter(e.target.value.trim().toLowerCase());
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && value.trim() !== '') {
              // Connect the real search page here, e.g.
              // navigate('/search.html?q=' + encodeURIComponent(value.trim()));
              console.log('Searching Char Dham:', value.trim());
            }
          }}
        />
      </div>
      <div className={open ? 'search-result active' : 'search-result'} id="searchResult">
        {SEARCH_SUGGESTIONS.map((item) => (
          <div
            className="search-result-item"
            key={item}
            style={filter === null ? undefined : { display: isVisible(item) ? 'block' : 'none' }}
            onClick={() => {
              setValue(item);
              setOpen(false);
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
