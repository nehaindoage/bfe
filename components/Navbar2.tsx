'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { scrollTo, scrollToSection } from '../lib/lenis';
import { useNavigate, useRoute } from '../lib/router';
import { useSite } from './SiteProvider';
import { subscribeChrome } from '../lib/chrome';
import { CONTACT, SOCIAL_LINKS, whatsappLink } from '../lib/contact';
import { PACKAGES_DATA } from './PackagesSection';
import { TRAVEL_ITINERARIES } from '../lib/travel';
import {
  Search,
  Menu,
  X,
  Phone,
  Plane,
  ArrowRight,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  MessageCircle,
  ChevronRight,
  LogOut,
  UserRound,
} from 'lucide-react';

const SEARCH_HINTS = ['Maldives', 'Central Asia', 'Edinburgh', 'Dublin'];

type TravelMenuPlace = { label: string; href: string };
type TravelMenuRegion = { name: string; places: TravelMenuPlace[] };
type TravelMenuGroup = { name: string; sourceRegions: string[] };

const TRAVEL_MENU_GROUPS: TravelMenuGroup[] = [
  {
    name: 'Asia',
    sourceRegions: ['Central Asia', 'East Asia', 'South Asia', 'Southeast Asia', 'Indonesia'],
  },
  {
    name: 'Africa',
    sourceRegions: ['North Africa', 'Indian Ocean'],
  },
  {
    name: 'Europe',
    sourceRegions: ['Europe & Asia', 'Caucasus'],
  },
  {
    name: 'Middle East',
    sourceRegions: ['Middle East'],
  },
  {
    name: 'Oceania',
    sourceRegions: ['Oceania'],
  },
];

const getItineraryRegion = (eyebrow: string) =>
  eyebrow.split(/[·•]/)[0].trim() || 'Other';

const getItineraryLabel = (itinerary: (typeof TRAVEL_ITINERARIES)[number]) =>
  itinerary.title.includes(':')
    ? itinerary.title.split(':')[0].trim()
    : itinerary.titleAccent;

const TRAVEL_MENU_REGIONS: TravelMenuRegion[] = TRAVEL_MENU_GROUPS.map((group) => {
  const sourceRegions = new Set(group.sourceRegions.map((region) => region.toLowerCase()));

  const places = TRAVEL_ITINERARIES.filter((itinerary) =>
    sourceRegions.has(getItineraryRegion(itinerary.eyebrow).toLowerCase())
  ).map((itinerary) => ({
    label: getItineraryLabel(itinerary),
    href: `/luxury-travel/${itinerary.slug}`,
  }));

  return { name: group.name, places };
}).filter((group) => group.places.length > 0);

export const Navbar2: React.FC = () => {
  const { goPlan: onOpenPlanner, openContact: onOpenContact, openPackage, openLogin: onOpenLogin, openSignup: onOpenSignup } = useSite();
  const { data: session, status } = useSession();
  const navigate = useNavigate();
  const route = useRoute();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideChrome, setHideChrome] = useState(false);

  // Pages that render their own sticky section nav ask the navbar to step away
  // while scrolling down, and to return as soon as the reader scrolls back up.
  useEffect(() => subscribeChrome((chrome) => setHideChrome(chrome.navHidden)), []);
  const [fullScreenMenuOpen, setFullScreenMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHintIndex, setSearchHintIndex] = useState(0);
  const [searchHintText, setSearchHintText] = useState('');
  const [searchHintDeleting, setSearchHintDeleting] = useState(false);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchFieldRef = useRef<HTMLDivElement>(null);
  // Cascading menu state: level-2 panel (About Us / Destinations) and level-3 region.
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  // Section anchors only exist on the homepage; elsewhere link to the route instead.
  const homeHref = route === '/' ? '#home' : '/';

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home');

      if (!hero) {
        setIsScrolled(window.scrollY > 40);
        return;
      }

      const rect = hero.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const heroProgress =
        scrollableDistance > 0
          ? Math.min(1, Math.max(0, -rect.top / scrollableDistance))
          : 1;

      setIsScrolled(heroProgress >= 1);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Lock body scroll when full screen menu is active
  useEffect(() => {
    if (fullScreenMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [fullScreenMenuOpen]);

  // Reset cascading panels whenever the menu closes
  useEffect(() => {
    if (!fullScreenMenuOpen) {
      setActiveMenu(null);
      setActiveRegion(null);
    }
  }, [fullScreenMenuOpen]);

  const closeFullScreenMenu = () => {
    setFullScreenMenuOpen(false);
    setActiveMenu(null);
    setActiveRegion(null);
  };

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullScreenMenuOpen(false);
        setAccountMenuOpen(false);
        setSearchOpen(false);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close the account dropdown when clicking outside of it
  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [accountMenuOpen]);

  useEffect(() => {
    if (searchQuery) return;

    const currentHint = SEARCH_HINTS[searchHintIndex];
    let timer = 0;

    if (!searchHintDeleting) {
      if (searchHintText.length < currentHint.length) {
        timer = window.setTimeout(
          () => setSearchHintText(currentHint.slice(0, searchHintText.length + 1)),
          80
        );
      } else {
        timer = window.setTimeout(() => setSearchHintDeleting(true), 1500);
      }
    } else if (searchHintText.length > 0) {
      timer = window.setTimeout(
        () => setSearchHintText(currentHint.slice(0, searchHintText.length - 1)),
        35
      );
    } else {
      timer = window.setTimeout(() => {
        setSearchHintDeleting(false);
        setSearchHintIndex((prev) => (prev + 1) % SEARCH_HINTS.length);
      }, 240);
    }

    return () => window.clearTimeout(timer);
  }, [searchQuery, searchHintIndex, searchHintText, searchHintDeleting]);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchPanelRef.current?.contains(target)) return;
      if (searchFieldRef.current?.contains(target)) return;
      setSearchOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

  // Reset the broken-image fallback whenever the user/session changes (e.g. after sign out/in)
  useEffect(() => {
    setAvatarFailed(false);
  }, [session?.user?.image, status]);

  const isAuthenticated = status === 'authenticated';
  const accountName = session?.user?.name ?? session?.user?.email ?? 'Member';
  const accountInitial = accountName.trim().charAt(0).toUpperCase() || 'M';

  const handleNavClick = (href: string) => {
    setFullScreenMenuOpen(false);
    if (route !== '/') {
      navigate('/');
      window.setTimeout(() => scrollToSection(href, { offset: -80 }), 450);
      return;
    }
    scrollTo(href, { offset: -80 });
  };

  // Region pages that exist today; everything else stays a preview submenu.
  const REGION_HREFS: Record<string, string> = { Europe: '/destinations/europe' };
  const goRegion = (name: string) => {
    const href = REGION_HREFS[name];
    if (!href) return false;
    setFullScreenMenuOpen(false);
    setActiveMenu(null);
    navigate(href);
    return true;
  };

  // Cascading menu: level-1 items, level-2 flyouts (About Us / Destinations),
  // level-3 places per region, generated from TRAVEL_ITINERARIES.
  const MENU_ITEMS: {
    label: string;
    href?: string;
    key?: string;
    children?: { label: string; href: string }[];
    regions?: TravelMenuRegion[];
  }[] = [
    { label: 'Home', href: '#home' },
    {
      label: 'About Us',
      key: 'about',
      children: [
        { label: 'Who We Are', href: '/about#who-we-are' },
        { label: 'What We Do', href: '/about#what-we-do' },
        { label: 'Who Are We For', href: '/about#who-are-we-for' },
        { label: 'What to Expect', href: '/about#what-to-expect' },
        { label: 'How We Work', href: '/about#how-we-work' },
      ],
    },
    {
      label: 'Travel Itineraries',
      key: 'destinations',
      regions: TRAVEL_MENU_REGIONS,
    },
    { label: 'Create Bucket List', href: '/create-the-bucketlist' },
    { label: 'E-Shop', href: '/e-shop' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'FAQs', href: '/faq' },
  ];

  const solidHeader =
    isScrolled ||
    route === '/enquiry' ||
    route === '/about' ||
    route === '/create-the-bucketlist' ||
    route === '/e-shop' ||
    route === '/faq' ||
    route === '/terms-and-conditions' ||
    route === '/privacy-policy' ||
    route === '/travel-assessment' ||
    route.startsWith('/blogs') ||
    route.startsWith('/account');

  // Every public page is on the dark grey theme, so its chrome (bar + full-screen menu) darkens to match;
  // the admin area keeps the lighter grey.
  const darkChrome = !route.startsWith('/admin');
  const chromeBg = darkChrome ? 'bg-[#595959]' : 'bg-[#808080]';
  // Search dropdown stays one step darker than the bar on both themes.
  const searchPanelBg = darkChrome ? 'bg-[#4d4d4d]/97' : 'bg-[#737373]/97';
  const searchResultsBg = darkChrome ? 'bg-[#3f3f3f]/80' : 'bg-[#5f5f5f]/80';

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const searchTerm = searchQuery.trim().toLowerCase();
  const searchResults = searchTerm
    ? PACKAGES_DATA.filter(
        (pkg) =>
          pkg.title.toLowerCase().includes(searchTerm) ||
          pkg.tagline.toLowerCase().includes(searchTerm) ||
          pkg.categoryTag?.toLowerCase().includes(searchTerm) ||
          pkg.locations.some((location) => location.toLowerCase().includes(searchTerm)) ||
          pkg.highlights.some((highlight) => highlight.toLowerCase().includes(searchTerm))
      )
    : [];

  const selectSearchResult = (pkg: (typeof PACKAGES_DATA)[number]) => {
    closeSearch();
    openPackage(pkg);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchResults[0]) {
      e.preventDefault();
      selectSearchResult(searchResults[0]);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hideChrome ? '-translate-y-full' : 'translate-y-0'
        } ${
          solidHeader
            ? chromeBg + ' backdrop-blur-md shadow-lg py-3 sm:py-3.5 border-b border-white/10'
            : chromeBg + ' backdrop-blur-md shadow-lg py-3 sm:py-3.5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left Zone: Logo Lockup */}
            <div className="flex items-center justify-start shrink-0">
              <a
                href={homeHref}
                onClick={(e) => {
                  e.preventDefault();
                  if (route !== '/') {
                    navigate('/');
                  } else {
                    scrollTo(0);
                  }
                }}
                className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c59b67] rounded-sm"
                aria-label="Beyond Forever Earth Home"
              >
                <img
                  src="/logo.png"
                  alt="Beyond Forever Earth"
                  className="w-auto object-contain h-9 sm:h-14"
                />
              </a>
            </div>

            {/* Right Zone: Primary CTA, WhatsApp, Search & Menu */}
            <div className="flex-1 flex items-center justify-end gap-2 sm:gap-3">
              {/* WhatsApp Secondary CTA */}
              {/* <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp a travel specialist"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/30 flex items-center justify-center text-white/90 hover:text-white hover:border-[#c59b67] hover:bg-white/10 active:scale-95 transition-all focus-visible:outline-none"
              >
                <MessageCircle className="w-4 h-4" />
              </a> */}

              {/* Search Field */}
              <div
                ref={searchFieldRef}
                className="relative hidden md:flex h-9 w-40 lg:w-56 items-center gap-2  border border-white/60 bg-white/5 px-3 shrink-0 transition-colors focus-within:border-[#fba500]/80 focus-within:bg-white/[0.08]"
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-[#fba500]" />
                <div className="relative h-full flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    onFocus={() => setSearchOpen(true)}
                    onKeyDown={handleSearchKeyDown}
                    aria-label="Search destinations"
                    aria-expanded={searchOpen}
                    className="h-full w-full bg-transparent text-xs text-white caret-[#fba500] focus:outline-none"
                  />
                  {!searchQuery && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-xs text-white/70"
                    >
                      {searchHintText}
                      <span className="ml-0.5 inline-block h-3.5 w-px bg-[#fba500] animate-pulse" />
                    </span>
                  )}
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="flex h-5 w-5 shrink-0 items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Persistent Primary CTA */}
              <a
                href='/create-the-bucketlist'
                aria-label="Create bucket list"
                className="h-8 sm:h-9 px-3 sm:px-5  flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#081726] bg-[#fba500] border border-[#f3e2c0]/70 shadow-[0_0_18px_rgba(197,155,103,0.35)] hover:shadow-[0_0_28px_rgba(197,155,103,0.6)] hover:from-[#e8c697] hover:via-[#d6aa75] hover:to-[#c59b67] active:scale-95 transition-all duration-300 cursor-pointer focus-visible:outline-none shrink-0"
              >
                <span className="whitespace-nowrap hidden sm:inline">create bucket list</span>
                <Plane className="w-3.5 h-3.5" />
              </a>

              {/* Account / Sign in */}
              <div className="relative" ref={accountMenuRef}>
                {isAuthenticated ? (
                  <button
                    onClick={() => setAccountMenuOpen((prev) => !prev)}
                    aria-label="Open account menu"
                    aria-expanded={accountMenuOpen}
                    className="w-8 h-8 sm:w-9 sm:h-9  overflow-hidden border border-white/30 hover:border-[#c59b67] bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c59b67]"
                  >
                    {session?.user?.image && !avatarFailed ? (
                      <img
                        src={session.user.image}
                        alt={accountName}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-semibold text-[#c59b67]">{accountInitial}</span>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={onOpenLogin}
                    aria-label="Sign in or create an account"
                    className="h-8 sm:h-9 px-3 sm:px-4  border border-white/30 hover:border-[#c59b67] hover:bg-white/10 text-white/90 hover:text-white text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer active:scale-95 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c59b67]"
                  >
                    Sign In
                  </button>
                )}

                {isAuthenticated && accountMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 rounded-none bg-[#3f3f3f] border border-white/20 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="px-4 py-3 border-b border-white/10">
                      <p className="text-sm text-white font-medium truncate">{accountName}</p>
                      {session?.user?.email && (
                        <p className="text-[11px] text-stone-400 truncate">{session.user.email}</p>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        navigate('/account');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-left text-xs font-medium tracking-wider uppercase text-stone-200 hover:text-[#fba500] hover:bg-white/5 transition-colors cursor-pointer border-b border-white/10"
                    >
                      <UserRound className="w-4 h-4" />
                      <span>My Bucket Lists</span>
                    </button>
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        signOut({ redirectTo: '/' });
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-left text-xs font-medium tracking-wider uppercase text-stone-200 hover:text-[#fba500] hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Phone Call Button */}
              <a
                href={`tel:${CONTACT.phoneTel}`}
                aria-label={`Call our 24/7 luxury concierge desk on ${CONTACT.phoneDisplay}`}
                title="Call our 24/7 Luxury Concierge Desk"
                className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9  border border-white/30 items-center justify-center text-[#fba500] hover:text-white hover:border-[#c59b67] hover:bg-white/10 active:scale-95 transition-all cursor-pointer focus-visible:outline-none"
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* Hamburger Button */}
              <button
                onClick={() => {
                  setAccountMenuOpen(false);
                  setFullScreenMenuOpen(true);
                }}
                aria-label="Open full screen navigation menu"
                className="h-8 sm:h-9 px-2.5 sm:px-3.5  border border-white/30 hover:border-[#c59b67] hover:bg-white/10 active:scale-95 flex items-center gap-2 text-white transition-all cursor-pointer group focus-visible:outline-none"
              >
                {/* <span className="hidden md:inline text-[11px] font-semibold tracking-widest uppercase text-stone-200 group-hover:text-[#c59b67] transition-colors font-sans">
                  Menu
                </span> */}
                <Menu className="w-4 h-4 text-white group-hover:text-[#c59b67] transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div
            ref={searchPanelRef}
            className={`animate-search-panel absolute left-0 right-0 top-full border-t border-white/10 ${searchPanelBg} backdrop-blur-xl shadow-2xl`}
          >
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
              {searchTerm ? (
                <div
                  data-lenis-prevent
                  className={`max-h-[55vh] overflow-y-auto border border-white/10 ${searchResultsBg} p-2`}
                >
                  {searchResults.length > 0 ? (
                    searchResults.slice(0, 6).map((pkg, index) => (
                      <button
                        key={pkg.id}
                        onClick={() => selectSearchResult(pkg)}
                        style={{ animationDelay: `${index * 45}ms` }}
                        className="animate-search-result group flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-white/5 cursor-pointer"
                      >
                        <img
                          src={pkg.image}
                          alt=""
                          className="h-12 w-14 shrink-0 object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-white transition-colors group-hover:text-[#fba500]">
                            {pkg.title}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-white/70">
                            <MapPin className="h-3 w-3 shrink-0 text-[#fba500]" />
                            {pkg.locations.join(', ')}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-all group-hover:translate-x-0.5 group-hover:text-[#fba500]" />
                      </button>
                    ))
                  ) : (
                    <div className="animate-search-result px-4 py-7 text-center text-sm text-white/70">
                      No journeys found for{' '}
                      <span className="text-white/80">“{searchQuery.trim()}”</span>.
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                    Try
                  </span>
                  {SEARCH_HINTS.map((term, index) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      style={{ animationDelay: `${90 + index * 70}ms` }}
                      className="animate-search-result cursor-pointer text-[11px] font-medium uppercase tracking-wider text-white/75 transition-colors hover:text-[#fba500]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Full-Screen Luxury Navigation Menu */}
      {fullScreenMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          className={`fixed inset-0 z-[100] ${chromeBg} text-white overflow-y-auto animate-in fade-in duration-300 flex flex-col justify-between`}
        >
          {/* Full Screen Menu Top Header Bar */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between border-b border-white/10">
            {/* Left: Phone inside full screen */}
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="inline-flex items-center gap-2 text-stone-300 hover:text-[#fba500] transition-colors text-xs font-medium tracking-wider"
            >
              <Phone className="w-3.5 h-3.5 text-[#fba500]" />
              <span className="hidden sm:block">{CONTACT.phoneDisplay}</span>
            </a>

            {/* Center: Monogram inside full screen */}
             <a
                href={homeHref}
                onClick={(e) => {
                  e.preventDefault();
                  setFullScreenMenuOpen(false);
                  if (route !== '/') {
                    navigate('/');
                  } else {
                    scrollTo(0);
                  }
                }}
                className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fba500] rounded-sm"
                aria-label="Beyond Forever Earth Home"
              >
                <img
                  src="/logo.png"
                  alt="Beyond Forever Earth"
                  className={`w-auto object-contain transition-all duration-300 ${
                    solidHeader ? 'h-7 sm:h-10' : 'h-9 sm:h-14'
                  }`}
                />
              </a>
            {/* Right: Close Button */}
            <button
              onClick={() => setFullScreenMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-none border border-white/30 hover:border-[#fba500] hover:bg-white/10 text-white transition-all cursor-pointer group"
            >
              <span className="hidden sm:block text-[11px] font-semibold tracking-widest uppercase text-stone-300 group-hover:text-[#fba500]">
                Close
              </span>
              <X className="w-4 h-4 text-white group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>

          {/* Full Screen Menu Main Body */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex-1 flex flex-col justify-center">
            <div className="flex flex-col lg:flex-row lg:flex-nowrap lg:justify-between lg:items-center gap-10 lg:gap-6 xl:gap-8">
              {/* Left Column: Cascading Navigation */}
              <div className="min-w-0 w-full space-y-4 sm:space-y-6 lg:flex-1">
                <div className="flex items-center gap-2 mb-2 sm:mb-4">
                  <span className="w-5 h-[1px] bg-[#fba500]" />
                  <span className="text-[10px] sm:text-[11px] tracking-[0.28em] font-semibold text-[#fba500] uppercase font-sans [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
                    CURATED NAVIGATION
                  </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:flex-nowrap lg:items-start gap-4 xl:gap-5">
                  {/* Level 1: Main menu */}
                  <nav className="flex flex-col space-y-2 sm:space-y-3 shrink-0 w-full lg:w-[240px] xl:w-[280px] 2xl:w-[300px]">
                    {MENU_ITEMS.map((item) => {
                      const hasPanel = Boolean(item.key);
                      const isActive = Boolean(item.key && activeMenu === item.key);
                      return (
                        <div key={item.label}>
                        <button
                          key={item.label}
                          onMouseEnter={() => {
                            if (item.key) {
                              setActiveMenu(item.key);
                              if (item.key !== 'destinations') setActiveRegion(null);
                            } else {
                              setActiveMenu(null);
                              setActiveRegion(null);
                            }
                          }}
                          onClick={() => {
                            if (item.key) {
                              const key = item.key;
                              // Toggle the flyout (tap support on touch devices)
                              setActiveMenu((prev) => (prev === key ? null : key));
                              if (key !== 'destinations') setActiveRegion(null);
                              return;
                            }
                            closeFullScreenMenu();
                            if (item.href?.startsWith('/')) {
                              navigate(item.href);
                              return;
                            }
                            if (item.href === 'plan') {
                              onOpenPlanner();
                              return;
                            }
                            if (item.href) handleNavClick(item.href);
                          }}
                          className={`group flex items-center justify-between gap-4 text-left py-1.5 transition-all cursor-pointer focus-visible:outline-none lg:whitespace-nowrap ${
                            isActive ? 'translate-x-1' : ''
                          }`}
                        >
                          <span className="flex items-baseline gap-4 sm:gap-5">
                            <span className="font-mono text-xs sm:text-sm text-[#fba500] tracking-wider tabular-nums font-light opacity-80 group-hover:opacity-100 transition-all">
                              {String(MENU_ITEMS.indexOf(item) + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`font-serif text-xl sm:text-2xl xl:text-3xl tracking-tight transition-all ${
                                isActive
                                  ? 'text-[#fba500]'
                                  : 'text-stone-200 group-hover:text-white group-hover:translate-x-2'
                              }`}
                            >
                              {item.label}
                            </span>
                          </span>
                          {hasPanel && (
                            <ChevronRight
                              className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                                isActive
                                  ? 'text-[#fba500] rotate-90 opacity-100'
                                  : 'text-stone-500 opacity-60 group-hover:text-[#fba500]'
                              }`}
                            />
                          )}
                        </button>

                        {/* Mobile: normal dropdown under the item (desktop uses side panels) */}
                        {item.key && isActive && (
                          <div className="lg:hidden mt-2 mb-3 ml-9 pl-4 border-l border-white/15 space-y-1">
                            {item.key === 'about' &&
                              item.children?.map((child) => (
                                <button
                                  key={child.href}
                                  type="button"
                                  onClick={() => {
                                    setFullScreenMenuOpen(false);
                                    navigate(child.href);
                                  }}
                                  className="block w-full text-left text-base sm:text-lg text-stone-300 hover:text-[#fba500] py-1 cursor-pointer"
                                >
                                  {child.label}
                                </button>
                              ))}

                            {item.key === 'destinations' &&
                              item.regions?.map((region) => (
                                <div key={region.name}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (goRegion(region.name)) return;
                                      setActiveRegion((prev) => (prev === region.name ? null : region.name));
                                    }}
                                    className="w-full flex items-center justify-between text-left text-base sm:text-lg text-stone-300 hover:text-[#fba500] py-1 cursor-pointer"
                                  >
                                    <span>{region.name}</span>
                                    <ChevronRight
                                      className={`w-3.5 h-3.5 transition-transform ${
                                        activeRegion === region.name ? 'rotate-90 text-[#fba500]' : ''
                                      }`}
                                    />
                                  </button>

                                  {activeRegion === region.name && (
                                    <div className="mt-1 ml-3 pl-3 border-l border-[#fba500]/40 space-y-0.5">
                                      {region.places.map((place) => (
                                        <button
                                          key={place.href}
                                          type="button"
                                          onClick={() => {
                                            closeFullScreenMenu();
                                            navigate(place.href);
                                          }}
                                          className="block text-left text-sm text-stone-300 hover:text-[#fba500] py-1 cursor-pointer"
                                        >
                                          {place.label}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                          </div>
                        )}
                        </div>
                      );
                    })}
                  </nav>

                  {/* Level 2: Flyout panel (About Us / Destinations) */}
                  {activeMenu && (
                    <div
                      key={activeMenu}
                      className="hidden lg:block animate-in fade-in slide-in-from-right-2 duration-200 border-l border-white/15 pl-3 xl:pl-4 py-1.5"
                    >
                      {activeMenu === 'about' && (
                        <div>
                          <span className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#fba500] font-semibold font-sans [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] block mb-4 sm:mb-5">About Us</span>
                          <ul className="flex flex-col space-y-2 sm:space-y-3">
                            {MENU_ITEMS.find((m) => m.key === 'about')?.children?.map((child) => (
                              <li key={child.href}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFullScreenMenuOpen(false);
                                    navigate(child.href);
                                  }}
                                  className="group flex items-baseline text-left py-1.5 cursor-pointer"
                                >
                                  <span className="font-serif text-xl xl:text-2xl text-stone-200 tracking-tight group-hover:text-[#fba500] group-hover:translate-x-2 transition-all">{child.label}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeMenu === 'destinations' && (
                        <div>
                          <span className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#fba500] font-semibold font-sans [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] block mb-4 sm:mb-5">Destinations</span>
                          <ul className="flex flex-col space-y-2 sm:space-y-3">
                            {MENU_ITEMS.find((m) => m.key === 'destinations')?.regions?.map((region) => {
                              const isRegionActive = activeRegion === region.name;
                              return (
                                <li key={region.name}>
                                  <button
                                    type="button"
                                    onMouseEnter={() => setActiveRegion(region.name)}
                                    onClick={() => {
                                      if (goRegion(region.name)) return;
                                      setActiveRegion((prev) => (prev === region.name ? null : region.name));
                                    }}
                                    className="group w-full flex items-center justify-between gap-4 text-left py-1.5 cursor-pointer"
                                  >
                                    <span className={`font-serif text-xl xl:text-2xl tracking-tight group-hover:translate-x-2 transition-all ${isRegionActive ? 'text-[#fba500]' : 'text-stone-200 group-hover:text-[#fba500]'}`}>{region.name}</span>
                                    <ChevronRight className={`w-4 h-4 shrink-0 transition-all ${isRegionActive ? 'text-[#fba500] rotate-90 opacity-100' : 'text-stone-500 opacity-60 group-hover:text-[#fba500]'}`} />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Level 3: Places for the hovered region */}
                  {activeMenu === 'destinations' && activeRegion && (
                    <div
                      key={activeRegion}
                      className="hidden lg:block animate-in fade-in slide-in-from-right-2 duration-200 border-l border-[#fba500]/40 pl-3 xl:pl-4 py-1.5"
                    >
                      <span className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#fba500] font-semibold font-sans [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] block mb-4 sm:mb-5">{activeRegion}</span>
                      <ul className="flex flex-col space-y-2 sm:space-y-3">
                        {MENU_ITEMS.find((m) => m.key === 'destinations')?.regions?.find((r) => r.name === activeRegion)?.places.map((place) => (
                          <li key={place.href}>
                            <button
                              type="button"
                              onClick={() => {
                                closeFullScreenMenu();
                                navigate(place.href);
                              }}
                              className="group flex items-center gap-3 text-left py-1.5 cursor-pointer"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#fba500]/70 shrink-0" />
                              <span className="font-serif text-xl xl:text-2xl text-stone-200 tracking-tight group-hover:text-[#fba500] group-hover:translate-x-2 transition-all">{place.label}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Concierge Desk Card & Direct Actions */}
              <div className="w-full flex flex-col space-y-6 lg:w-[clamp(340px,34vw,460px)] lg:shrink-0">
                <div className="bg-[#454545]/85 backdrop-blur-md rounded-none p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] text-[#fba500] uppercase font-semibold [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] block mb-1">
                      PRIVATE ADVISORY
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                      Bespoke Travel Concierge
                    </h3>
                    <p className="text-xs text-stone-300 font-light leading-relaxed mt-2">
                      Connect directly with our senior destination curators to design a private, tailor-made itinerary.
                    </p>
                  </div>

                  {/* Contact details */}
                  <div className="space-y-3 text-xs text-stone-300 pt-2 border-t border-white/10">
                    <a
                      href={`tel:${CONTACT.phoneTel}`}
                      className="flex items-center gap-3 hover:text-[#fba500] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-[#fba500]">
                        <Phone className="w-3.5 h-3.5" />
                      </div>
                      <span>{CONTACT.phoneDisplay}</span>
                    </a>

                    {/* <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-[#fba500] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-[#fba500]">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </div>
                      <span>WhatsApp a Travel Specialist</span>
                    </a> */}

                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="flex items-center gap-3 hover:text-[#fba500] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-[#fba500]">
                        <Mail className="w-3.5 h-3.5" />
                      </div>
                      <span>{CONTACT.email}</span>
                    </a>

                    <div className="flex items-center gap-3 text-stone-400">
                      <div className="w-7 h-7 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-[#fba500]">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <span>Worli Shivaji Nagar, Worli, Mumbai, Maharashtra 400025</span>
                    </div>
                  </div>

                  {/* Signed-in member strip */}
                  {isAuthenticated && (
                    <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                      <div className="w-8 h-8 rounded-none overflow-hidden border border-white/20 bg-white/10 flex items-center justify-center shrink-0">
                        {session?.user?.image ? (
                          <img
                            src={session.user.image}
                            alt={accountName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-semibold text-[#fba500]">{accountInitial}</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white truncate">{accountName}</p>
                        {session?.user?.email && (
<p className="text-[11px] text-stone-300 truncate">{session.user.email}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFullScreenMenuOpen(false);
                          navigate('/account');
                        }}
                        className="shrink-0 text-[10px] font-semibold tracking-wider uppercase text-[#fba500] hover:text-[#ffd166] transition-colors cursor-pointer"
                      >
                        My Bucket Lists
                      </button>
                    </div>
                  )}

                  {/* Actions inside menu */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setFullScreenMenuOpen(false);
                        onOpenPlanner();
                      }}
                      className="py-3 px-2.5 bg-[#fba500] hover:bg-[#e69500] text-[#081726] text-[11px] font-semibold tracking-wide uppercase rounded-none transition-all shadow-md flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>Travel Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                    {isAuthenticated ? (
                      <button
                        onClick={() => {
                          setFullScreenMenuOpen(false);
                          signOut({ redirectTo: '/' });
                        }}
                        className="py-3 px-2.5 border border-white/25 hover:border-white hover:bg-white/10 text-white text-[11px] font-medium tracking-wide uppercase rounded-none transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <LogOut className="w-3.5 h-3.5 shrink-0" />
                        Sign Out
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setFullScreenMenuOpen(false);
                          onOpenSignup();
                        }}
                        className="py-3 px-2.5 border border-white/25 hover:border-white hover:bg-white/10 text-white text-[11px] font-medium tracking-wide uppercase rounded-none transition-all cursor-pointer whitespace-nowrap"
                      >
                        Create Account
                      </button>
                    )}
                  </div>
                </div>

                {/* Social Channels Strip */}
                <div className="flex items-center justify-between px-2 text-xs text-stone-400">
                  <span className="text-[11px] tracking-wider uppercase text-stone-400">
                    Follow the Journal
                  </span>
                  <div className="flex items-center space-x-3">
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Beyond Forever Earth on Instagram"
                      className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center text-stone-300 hover:text-white hover:border-[#fba500] hover:bg-white/5 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Beyond Forever Earth on Facebook"
                      className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center text-stone-300 hover:text-white hover:border-[#fba500] hover:bg-white/5 transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Beyond Forever Earth on YouTube"
                      className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center text-stone-300 hover:text-white hover:border-[#fba500] hover:bg-white/5 transition-colors"
                    >
                      <Youtube className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Beyond Forever Earth on LinkedIn"
                      className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center text-stone-300 hover:text-white hover:border-[#fba500] hover:bg-white/5 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full Screen Menu Bottom Bar */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-2">
            <span>© 2026 Beyond Forever Earth. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <span>Bespoke Luxury Travel Planners</span>
              <span>·</span>
              <button
                onClick={() => {
                  setFullScreenMenuOpen(false);
                  onOpenPlanner();
                }}
                className="text-[#fba500] hover:underline"
              >
                Start Your Itinerary
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
