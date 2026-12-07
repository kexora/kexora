import React, { useMemo, useState } from 'react';
import {
  SERVICE_CATALOG,
  SERVICE_PILLAR_META,
  ServicePillarId,
} from '../../data/servicesCatalog';
import { BlurKex } from '../universal';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Code2,
  Megaphone,
  Palette,
  Search,
  Smartphone,
  X,
} from 'lucide-react';

interface ServicesBentoProps {
  onSelectService: (serviceTitle: string, details?: string) => void;
  onNavigatePath?: (path: string) => void;
}

const PILLAR_ICONS: Record<ServicePillarId, React.ReactNode> = {
  'web-dev': <Code2 className="w-3.5 h-3.5" />,
  'app-game': <Smartphone className="w-3.5 h-3.5" />,
  'seo-marketing': <Megaphone className="w-3.5 h-3.5" />,
  'creative-business': <Palette className="w-3.5 h-3.5" />,
};

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onSelectService,
  onNavigatePath,
}) => {
  const [activePillar, setActivePillar] = useState<'all' | ServicePillarId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_CATALOG.filter((service) => {
      const matchesPillar =
        activePillar === 'all' || service.pillarId === activePillar;
      if (!matchesPillar) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortTitle.toLowerCase().includes(q) ||
        service.pillarName.toLowerCase().includes(q) ||
        service.plainSummary.toLowerCase().includes(q) ||
        service.microDeliverables.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [activePillar, searchQuery]);

  const activePillarMeta = useMemo(
    () => SERVICE_PILLAR_META.find((p) => p.id === activePillar),
    [activePillar]
  );

  const handleOpenService = (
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
    if (onNavigatePath) {
      event.preventDefault();
      onNavigatePath(path);
    }
  };

  return (
    <section
      id="services-explorer"
      className="py-16 sm:py-24 bg-white text-slate-900"
      data-accent-focus="indigo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <BlurKex
          direction="up"
          blurPx={12}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80"
        >
          <div className="max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-700 mb-2.5">
              Complete 24-Service Capabilities Catalog
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-[Outfit]"
              style={{ textWrap: 'balance' }}
            >
              Choose a Service to Explore Deliverables &amp; Packages
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Every service opens a dedicated guide with what is included,
              delivery timelines, FAQs, and side-by-side Basic, Standard, and
              Premium packages.
            </p>
          </div>

          {/* Search Pill */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="services-catalog-search" className="sr-only">
              Search all 24 Kexora services
            </label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                id="services-catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search all 24 services..."
                className="w-full pl-11 pr-10 py-3 rounded-full bg-slate-50 border border-slate-200/90 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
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
          </div>
        </BlurKex>

        {/* Unified Segmented Pillar Filter Pills */}
        <div className="py-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter services by capability pillar"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === 'all'}
              onClick={() => setActivePillar('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activePillar === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              <span>All 24 Services</span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  activePillar === 'all' ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                24
              </span>
            </button>

            {SERVICE_PILLAR_META.map((pillar) => {
              const isSelected = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                  }`}
                >
                  <span className={isSelected ? 'text-indigo-300' : 'text-slate-500'}>
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <span>{pillar.shortName}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    6
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
            Showing {filteredServices.length} of {SERVICE_CATALOG.length} services
          </div>
        </div>

        {/* Active Pillar Context Strip */}
        {activePillarMeta && (
          <div className="py-4 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
            <div>
              <span className="font-bold text-slate-900">
                {activePillarMeta.name}:
              </span>{' '}
              {activePillarMeta.tagline}
            </div>
            <button
              type="button"
              onClick={() => setActivePillar('all')}
              className="text-xs font-bold text-indigo-700 hover:text-slate-900 rounded-full transition-colors self-start sm:self-auto cursor-pointer"
            >
              Show all pillars
            </button>
          </div>
        )}

        {/* Open Box-Free 2-Column Hairline-Divided Service Directory */}
        {filteredServices.length === 0 ? (
          <div className="py-20 text-center space-y-4 border-b border-slate-200/80">
            <p className="text-base font-bold text-slate-900 font-[Outfit]">
              No services matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try searching for WordPress, Mobile Apps, SEO, Branding, or clear
              the filter to view all 24 Kexora services.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActivePillar('all');
              }}
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset Service Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="group py-8 border-b border-slate-200/80 hover:border-slate-900/40 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  {/* Top Metadata Hairline Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      <span className="font-mono text-slate-400 tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        /
                      </span>
                      <span className="text-indigo-700/90">
                        {service.pillarName}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600 tabular-nums">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{service.turnaround}</span>
                    </span>
                  </div>

                  {/* Clickable Service Title */}
                  <h3 className="text-xl sm:text-[22px] font-extrabold tracking-tight text-slate-900 font-[Outfit] leading-snug">
                    <a
                      href={service.path}
                      onClick={(e) => handleOpenService(e, service.path)}
                      className="inline-flex items-center gap-2 rounded-full group-hover:text-indigo-700 transition-colors"
                    >
                      <span>{service.title}</span>
                    </a>
                  </h3>

                  {/* Plain-English 2-line Summary */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.plainSummary}
                  </p>

                  {/* 4 Scannable Micro-Deliverable Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {service.microDeliverables.map((deliverable) => (
                      <span
                        key={deliverable}
                        className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
                      >
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Pills (ZERO Pricing Shown Here) */}
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href={service.path}
                    onClick={(e) => handleOpenService(e, service.path)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors"
                  >
                    <span>View Details &amp; Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(
                        service.title,
                        `Hi Kexora team, I would like a tailored scope and timeline for ${service.title}.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-slate-800 border border-slate-200 hover:border-slate-900 hover:text-slate-900 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
