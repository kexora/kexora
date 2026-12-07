import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Check,
  Search,
  ArrowRight,
  Code2,
  Smartphone,
  Megaphone,
  Palette,
  X,
  Layers,
} from 'lucide-react';
import {
  SERVICE_CATALOG,
  SERVICE_PILLAR_META,
  type ServicePillarId,
} from '../../data/servicesCatalog';

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface DropdownGroup {
  label: string;
  options: DropdownOption[];
}

export interface DropdownProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options?: DropdownOption[];
  groups?: DropdownGroup[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  className?: string;
  accent?: 'default' | 'indigo';
}

export const Dropdown: React.FC<DropdownProps> = ({
  id,
  label,
  value,
  onChange,
  options = [],
  groups = [],
  placeholder = 'Select an option',
  searchable = false,
  searchPlaceholder = 'Filter options...',
  className = '',
  accent = 'default',
}) => {
  const isIndigo = accent === 'indigo';
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openUpward, setOpenUpward] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize all options to find the currently selected item
  const allOptions = useMemo(() => {
    const flatFromGroups = groups.flatMap((g) => g.options);
    return [...options, ...flatFromGroups];
  }, [options, groups]);

  const selectedOption = useMemo(() => {
    return (
      allOptions.find((opt) => opt.value === value) || {
        value,
        label: value || placeholder,
      }
    );
  }, [allOptions, value, placeholder]);

  // Filter options/groups when searchable is enabled
  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        options: group.options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(q) ||
            (opt.sublabel && opt.sublabel.toLowerCase().includes(q)) ||
            group.label.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.options.length > 0);
  }, [groups, searchQuery]);

  const filteredFlatOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.sublabel && opt.sublabel.toLowerCase().includes(q))
    );
  }, [options, searchQuery]);

  // Smart viewport positioning: check if menu should open upward or downward
  const toggleDropdown = () => {
    if (!isOpen && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 290 && rect.top > 300);
    }
    setIsOpen((prev) => !prev);
  };

  // Focus search input when opened
  useEffect(() => {
    if (isOpen && searchable) {
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
    } else if (!isOpen) {
      setSearchQuery('');
    }
  }, [isOpen, searchable]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative select-none ${className}`}>
      {label && (
        <label
          htmlFor={id}
          onClick={() => toggleDropdown()}
          className="text-xs font-bold text-zinc-800 block mb-1 cursor-pointer"
        >
          {label}
        </label>
      )}

      {/* Trigger Button — Sleek Smart-Size Pill/Rounded Control */}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={toggleDropdown}
        className={`w-full px-4 py-2.5 rounded-full text-left transition-all duration-200 flex items-center justify-between gap-2 border cursor-pointer ${
          isIndigo
            ? isOpen
              ? 'bg-white border-indigo-500 shadow-[0_0_0_3px_rgba(79,70,229,0.12)]'
              : 'bg-slate-50/90 border-slate-200/90 hover:border-indigo-300 hover:bg-indigo-50/40'
            : isOpen
              ? 'bg-white border-zinc-950 shadow-[0_0_0_3px_rgba(9,9,11,0.06)]'
              : 'bg-[#FAFAFB] border-zinc-300/90 hover:border-zinc-400 hover:bg-white'
        }`}
      >
        <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
          <span className="text-xs sm:text-[13px] font-semibold text-zinc-950 truncate">
            {selectedOption.label}
          </span>
          {selectedOption.sublabel && (
            <span
              className={`text-[11px] font-mono tabular-nums shrink-0 ${
                isIndigo ? 'text-indigo-600/80 font-medium' : 'text-zinc-500'
              }`}
            >
              {selectedOption.sublabel}
            </span>
          )}
        </div>

        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isIndigo
              ? isOpen
                ? 'rotate-180 text-indigo-600'
                : 'text-indigo-500'
              : isOpen
                ? 'rotate-180 text-zinc-950'
                : 'text-zinc-500'
          }`}
        />
      </button>

      {/* iOS / macOS Frosted Glass Blur Popover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="listbox"
            initial={{
              opacity: 0,
              scale: 0.96,
              y: openUpward ? 6 : -6,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: openUpward ? 4 : -4,
            }}
            transition={{
              duration: 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              transformOrigin: openUpward ? 'bottom center' : 'top center',
            }}
            className={`absolute left-0 right-0 z-50 ${
              openUpward ? 'bottom-full mb-2' : 'top-full mt-2'
            } rounded-2xl bg-white/82 backdrop-blur-2xl saturate-150 border border-zinc-200/85 ring-1 ring-black/[0.04] shadow-[0_22px_50px_-10px_rgba(0,0,0,0.16),0_6px_16px_-4px_rgba(0,0,0,0.06)] overflow-hidden`}
          >
            {/* Optional Compact Spotlight Search Bar inside Dropdown */}
            {searchable && (
              <div className="p-2 border-b border-zinc-200/70 bg-white/60">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full pl-8 pr-3.5 py-1.5 bg-zinc-100/80 hover:bg-zinc-100 focus:bg-white rounded-full text-xs text-zinc-950 placeholder-zinc-400 border border-transparent focus:border-zinc-300 transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Smart-Size Scrollable Menu Body */}
            <div className="max-h-60 overflow-y-auto overscroll-contain p-1.5 space-y-1">
              {/* Flat Options */}
              {filteredFlatOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(opt.value)}
                    className={`w-full px-3.5 py-2 rounded-full text-left flex items-center justify-between gap-2.5 transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? isIndigo
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-xs'
                          : 'bg-zinc-950 text-white font-semibold shadow-xs'
                        : isIndigo
                          ? 'text-slate-800 hover:bg-indigo-50/80 hover:text-indigo-950'
                          : 'text-zinc-800 hover:bg-zinc-950/[0.06] active:bg-zinc-950/[0.1]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
                      <span className="text-xs truncate">{opt.label}</span>
                      {opt.sublabel && (
                        <span
                          className={`text-[11px] font-mono tabular-nums shrink-0 ${
                            isSelected
                              ? isIndigo
                                ? 'text-indigo-100'
                                : 'text-zinc-300'
                              : 'text-zinc-500'
                          }`}
                        >
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                    <span className="w-4 h-4 flex items-center justify-center shrink-0">
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}

              {/* Grouped Options */}
              {filteredGroups.map((group, gIdx) => (
                <div
                  key={group.label}
                  className={
                    gIdx > 0 || filteredFlatOptions.length > 0
                      ? 'pt-1.5 mt-1 border-t border-zinc-200/60'
                      : ''
                  }
                >
                  <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    {group.label}
                  </div>
                  <div className="space-y-0.5">
                    {group.options.map((opt) => {
                      const isSelected = opt.value === value;
                      return (
                        <button
                          key={`${group.label}-${opt.value}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(opt.value)}
                          className={`w-full px-3.5 py-1.5 rounded-full text-left flex items-center justify-between gap-2.5 transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? isIndigo
                                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-xs'
                                : 'bg-zinc-950 text-white font-semibold shadow-xs'
                              : isIndigo
                                ? 'text-slate-800 hover:bg-indigo-50/80 hover:text-indigo-950'
                                : 'text-zinc-800 hover:bg-zinc-950/[0.06] active:bg-zinc-950/[0.1]'
                          }`}
                        >
                          <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
                            <span className="text-xs truncate">{opt.label}</span>
                            {opt.sublabel && (
                              <span
                                className={`text-[11px] font-mono tabular-nums shrink-0 ${
                                  isSelected
                                    ? isIndigo
                                      ? 'text-indigo-100'
                                      : 'text-zinc-300'
                                    : 'text-zinc-500'
                                }`}
                              >
                                {opt.sublabel}
                              </span>
                            )}
                          </div>
                          <span className="w-4 h-4 flex items-center justify-center shrink-0">
                            {isSelected && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {filteredFlatOptions.length === 0 &&
                filteredGroups.length === 0 && (
                  <div className="py-6 text-center text-xs text-zinc-400">
                    No matching services found.
                  </div>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ============================================================================
 * ANCHORED SERVICES MEGA-MENU DROPDOWN (Zero Prices · Zero Dark Backdrop)
 * ========================================================================== */

const MEGA_MENU_PILLAR_ICONS: Record<ServicePillarId, React.ReactNode> = {
  'web-dev': <Code2 className="w-4 h-4" />,
  'app-game': <Smartphone className="w-4 h-4" />,
  'seo-marketing': <Megaphone className="w-4 h-4" />,
  'creative-business': <Palette className="w-4 h-4" />,
};

export interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigatePath: (path: string) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
  onNavigatePath,
  onMouseEnter,
  onMouseLeave,
}) => {
  const [activePillar, setActivePillar] = useState<ServicePillarId>('web-dev');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const displayedServices = useMemo(() => {
    if (normalizedQuery) {
      return SERVICE_CATALOG.filter(
        (srv) =>
          srv.title.toLowerCase().includes(normalizedQuery) ||
          srv.shortTitle.toLowerCase().includes(normalizedQuery) ||
          srv.pillarName.toLowerCase().includes(normalizedQuery) ||
          srv.plainSummary.toLowerCase().includes(normalizedQuery)
      );
    }
    return SERVICE_CATALOG.filter((srv) => srv.pillarId === activePillar);
  }, [activePillar, normalizedQuery]);

  const activePillarMeta = useMemo(
    () => SERVICE_PILLAR_META.find((p) => p.id === activePillar),
    [activePillar]
  );

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onClose();
    onNavigatePath(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="kexora-services-mega-menu"
          role="region"
          aria-label="Explore all 24 Kexora services"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          data-accent-focus="indigo"
          className="hidden md:block absolute left-0 right-0 top-full z-50 bg-white/96 backdrop-blur-2xl backdrop-saturate-180 border-b border-slate-200/80 text-slate-900 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Search Bar */}
            <div className="py-4 border-b border-slate-200/80 flex items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md flex items-center">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search all 24 services (e.g. WordPress, Mobile App, SEO, Logo)..."
                  className="w-full pl-11 pr-9 py-2.5 rounded-full bg-slate-100/80 border border-slate-200/80 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear service search"
                    className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500 hidden lg:inline">
                  24 specialized services across 4 engineering pillars
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close services menu"
                  className="p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Two-Column Anchored Explorer Body */}
            <div className="grid grid-cols-12 gap-8 py-6">
              {/* Left Pillar Navigation Rail */}
              <div className="col-span-4 pr-6 border-r border-slate-200/80 space-y-1.5">
                <div className="px-3.5 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Service Pillars
                </div>
                {SERVICE_PILLAR_META.map((pillar) => {
                  const isSelected = !normalizedQuery && activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onMouseEnter={() => {
                        if (!normalizedQuery) setActivePillar(pillar.id);
                      }}
                      onClick={() => {
                        setSearchQuery('');
                        setActivePillar(pillar.id);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-full transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white font-bold'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 font-semibold'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          className={
                            isSelected ? 'text-indigo-300' : 'text-slate-400'
                          }
                        >
                          {MEGA_MENU_PILLAR_ICONS[pillar.id]}
                        </span>
                        <span className="text-xs sm:text-sm truncate">
                          {pillar.name}
                        </span>
                      </span>
                      <span
                        className={`text-[11px] font-mono tabular-nums shrink-0 ${
                          isSelected ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        6
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right 2-Column Clean Hairline Service List (ZERO Pricing) */}
              <div className="col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-1 border-b border-slate-200/80">
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 font-[Outfit]">
                        {normalizedQuery
                          ? `Matching Services (${displayedServices.length})`
                          : activePillarMeta?.name}
                      </div>
                      {!normalizedQuery && activePillarMeta && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {activePillarMeta.tagline}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-indigo-700 shrink-0">
                      Open service guide →
                    </span>
                  </div>

                  {displayedServices.length === 0 ? (
                    <div className="py-12 text-center space-y-2">
                      <Layers className="w-6 h-6 text-slate-300 mx-auto" />
                      <p className="text-sm font-bold text-slate-900">
                        No services matched &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="text-xs text-slate-500">
                        Try another keyword or switch pillars on the left.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-8 max-h-[340px] overflow-y-auto pr-1">
                      {displayedServices.map((service) => (
                        <a
                          key={service.id}
                          href={service.path}
                          onClick={(e) => handleLinkClick(e, service.path)}
                          className="group py-3.5 border-b border-slate-200/75 hover:border-slate-900/40 transition-colors flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                                {service.index}
                              </span>
                              <span className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug truncate">
                                {service.title}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed line-clamp-1">
                              {service.plainSummary}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-700 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Hairline Footer Strip */}
            <div className="py-3.5 border-t border-slate-200/80 flex items-center justify-between gap-4">
              <a
                href="/services"
                onClick={(e) => handleLinkClick(e, '/services')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, '/pricing')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-900 text-xs font-bold transition-colors"
              >
                <span>Compare Full Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
