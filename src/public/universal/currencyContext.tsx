import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CurrencyCode } from '../../types';

export const DEFAULT_USD_TO_INR_RATE = 84;

const CURRENCY_PREF_STORAGE_KEY = 'kexora_currency_pref_v1';
const EXCHANGE_RATE_CACHE_KEY = 'kexora_usd_inr_rate_v1';
const EXCHANGE_RATE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const INDIAN_TIMEZONES = new Set(['Asia/Kolkata', 'Asia/Calcutta']);
const INDIAN_LANGUAGE_PREFIXES = new Set([
  'hi',
  'bn',
  'ta',
  'te',
  'mr',
  'gu',
  'kn',
  'ml',
  'pa',
  'or',
  'as',
  'ur',
]);

/**
 * Automatically detects whether a first-time visitor is in India (INR) or outside India (USD)
 * using synchronous browser timezone & locale signals (zero flicker on initial render).
 */
export function detectVisitorCurrency(): CurrencyCode {
  if (typeof window === 'undefined') {
    return 'INR';
  }

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timeZone && INDIAN_TIMEZONES.has(timeZone)) {
      return 'INR';
    }
    if (timeZone && !INDIAN_TIMEZONES.has(timeZone)) {
      // Non-Indian timezone strongly indicates global visitor unless locale explicitly specifies -IN
      const locales = [
        ...(Array.isArray(navigator.languages) ? navigator.languages : []),
        navigator.language || '',
      ];
      const hasExplicitIndiaRegion = locales.some((loc) =>
        loc.toLowerCase().endsWith('-in')
      );
      return hasExplicitIndiaRegion ? 'INR' : 'USD';
    }
  } catch {
    // Fallback to navigator locale inspection
  }

  try {
    const locales = [
      ...(Array.isArray(navigator.languages) ? navigator.languages : []),
      navigator.language || '',
    ];
    for (const loc of locales) {
      const normalized = loc.toLowerCase();
      if (!normalized) continue;
      if (normalized.endsWith('-in')) return 'INR';
      const langPrefix = normalized.split('-')[0];
      if (INDIAN_LANGUAGE_PREFIXES.has(langPrefix)) return 'INR';
    }
    return locales.length > 0 ? 'USD' : 'INR';
  } catch {
    return 'INR';
  }
}

export function readStoredCurrencyPreference(): CurrencyCode | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(CURRENCY_PREF_STORAGE_KEY);
    if (saved === 'INR' || saved === 'USD') {
      return saved;
    }
  } catch {
    // Ignore storage access errors (private mode / iframe restrictions)
  }
  return null;
}

function readCachedExchangeRate(): { rate: number; isFresh: boolean } {
  if (typeof window === 'undefined') {
    return { rate: DEFAULT_USD_TO_INR_RATE, isFresh: false };
  }
  try {
    const raw = window.localStorage.getItem(EXCHANGE_RATE_CACHE_KEY);
    if (!raw) return { rate: DEFAULT_USD_TO_INR_RATE, isFresh: false };
    const parsed = JSON.parse(raw) as { rate?: unknown; updatedAt?: unknown };
    const rate = Number(parsed.rate);
    const updatedAt = Number(parsed.updatedAt);
    if (Number.isFinite(rate) && rate >= 50 && rate <= 150) {
      const isFresh =
        Number.isFinite(updatedAt) &&
        Date.now() - updatedAt < EXCHANGE_RATE_TTL_MS;
      return { rate, isFresh };
    }
  } catch {
    // Ignore malformed cache
  }
  return { rate: DEFAULT_USD_TO_INR_RATE, isFresh: false };
}

/**
 * Auto-converts any INR price to clean whole USD using the live exchange rate.
 */
export function convertInrToUsd(
  inrAmount: number,
  usdToInrRate: number = DEFAULT_USD_TO_INR_RATE
): number {
  if (!Number.isFinite(inrAmount) || inrAmount <= 0) return 0;
  const safeRate =
    Number.isFinite(usdToInrRate) && usdToInrRate > 0
      ? usdToInrRate
      : DEFAULT_USD_TO_INR_RATE;
  return Math.max(1, Math.round(inrAmount / safeRate));
}

export function formatCurrencyNumber(
  amount: number,
  currency: CurrencyCode
): string {
  return currency === 'INR'
    ? Math.round(amount).toLocaleString('en-IN')
    : Math.round(amount).toLocaleString('en-US');
}

export interface CurrencyContextValue {
  currency: CurrencyCode;
  symbol: '₹' | '$';
  usdToInrRate: number;
  isAutoDetected: boolean;
  setCurrency: (next: CurrencyCode) => void;
  toggleCurrency: () => void;
  convertFromInr: (inrAmount: number) => number;
  formatAmount: (amount: number) => string;
  formatFromInr: (inrAmount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<{
    currency: CurrencyCode;
    isAutoDetected: boolean;
  }>(() => {
    const saved = readStoredCurrencyPreference();
    if (saved) {
      return { currency: saved, isAutoDetected: false };
    }
    return { currency: detectVisitorCurrency(), isAutoDetected: true };
  });

  const [usdToInrRate, setUsdToInrRate] = useState<number>(
    () => readCachedExchangeRate().rate
  );

  // Live background exchange-rate refresh (cached 12h in localStorage; graceful fallback on offline/error)
  useEffect(() => {
    const cached = readCachedExchangeRate();
    if (cached.isFresh) return;

    let cancelled = false;
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = window.setTimeout(() => controller?.abort(), 5000);

    fetch('https://open.er-api.com/v6/latest/USD', {
      signal: controller?.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data !== 'object') return;
        const liveInr = Number(data?.rates?.INR);
        if (Number.isFinite(liveInr) && liveInr >= 50 && liveInr <= 150) {
          setUsdToInrRate(liveInr);
          try {
            window.localStorage.setItem(
              EXCHANGE_RATE_CACHE_KEY,
              JSON.stringify({ rate: liveInr, updatedAt: Date.now() })
            );
          } catch {
            // Ignore storage write errors
          }
        }
      })
      .catch(() => {
        // Keep cached or default rate silently
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      controller?.abort();
    };
  }, []);

  // Sync currency instantaneously across multiple open browser tabs of kexora.in
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === CURRENCY_PREF_STORAGE_KEY &&
        (event.newValue === 'INR' || event.newValue === 'USD')
      ) {
        setState({ currency: event.newValue, isAutoDetected: false });
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setState({ currency: next, isAutoDetected: false });
    try {
      window.localStorage.setItem(CURRENCY_PREF_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleCurrency = useCallback(() => {
    setState((prev) => {
      const next: CurrencyCode = prev.currency === 'INR' ? 'USD' : 'INR';
      try {
        window.localStorage.setItem(CURRENCY_PREF_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return { currency: next, isAutoDetected: false };
    });
  }, []);

  const value = useMemo<CurrencyContextValue>(() => {
    const currency = state.currency;
    const symbol: '₹' | '$' = currency === 'INR' ? '₹' : '$';
    const convertFromInr = (inrAmount: number) =>
      currency === 'INR'
        ? Math.round(inrAmount)
        : convertInrToUsd(inrAmount, usdToInrRate);
    const formatAmount = (amount: number) =>
      formatCurrencyNumber(amount, currency);
    const formatFromInr = (inrAmount: number) =>
      formatCurrencyNumber(convertFromInr(inrAmount), currency);

    return {
      currency,
      symbol,
      usdToInrRate,
      isAutoDetected: state.isAutoDetected,
      setCurrency,
      toggleCurrency,
      convertFromInr,
      formatAmount,
      formatFromInr,
    };
  }, [state.currency, state.isAutoDetected, usdToInrRate, setCurrency, toggleCurrency]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (ctx) return ctx;

  // Safe fallback if rendered outside CurrencyProvider (e.g. isolated unit tests)
  return {
    currency: 'INR',
    symbol: '₹',
    usdToInrRate: DEFAULT_USD_TO_INR_RATE,
    isAutoDetected: true,
    setCurrency: () => {},
    toggleCurrency: () => {},
    convertFromInr: (inrAmount: number) => Math.round(inrAmount),
    formatAmount: (amount: number) => formatCurrencyNumber(amount, 'INR'),
    formatFromInr: (inrAmount: number) => formatCurrencyNumber(inrAmount, 'INR'),
  };
}
