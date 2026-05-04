/**
 * Internationalization Utilities
 *
 * Comprehensive i18n support for dates, numbers, currencies, and pluralization
 */

import { Language } from './translations';

// ============================================================================
// DATE & TIME FORMATTING
// ============================================================================

/**
 * Format date according to locale
 */
export function formatDate(date: Date | string | number, language: Language, options: Intl.DateTimeFormatOptions = {}): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options
  }).format(dateObj);
}

/**
 * Format time according to locale
 */
export function formatTime(date: Date | string | number, language: Language, options: Intl.DateTimeFormatOptions = {}): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(language, {
    hour: 'numeric',
    minute: '2-digit',
    ...options
  }).format(dateObj);
}

/**
 * Format date and time together
 */
export function formatDateTime(date: Date | string | number, language: Language, options: Intl.DateTimeFormatOptions = {}): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    ...options
  }).format(dateObj);
}

/**
 * Format relative time (e.g., "2 hours ago", "in 3 days")
 */
export function formatRelativeTime(date: Date | string | number, language: Language, baseDate: Date = new Date()): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  const diffInSeconds = Math.floor((dateObj.getTime() - baseDate.getTime()) / 1000);
  const absDiff = Math.abs(diffInSeconds);

  // Less than a minute
  if (absDiff < 60) {
    return getTranslation(language, 'time.justNow');
  }

  // Less than an hour
  if (absDiff < 3600) {
    const minutes = Math.floor(absDiff / 60);
    return formatPlural(language, 'time.minutesAgo', minutes);
  }

  // Less than a day
  if (absDiff < 86400) {
    const hours = Math.floor(absDiff / 3600);
    return formatPlural(language, 'time.hoursAgo', hours);
  }

  // Less than a week
  if (absDiff < 604800) {
    const days = Math.floor(absDiff / 86400);
    return formatPlural(language, 'time.daysAgo', days);
  }

  // More than a week - show full date
  return formatDate(dateObj, language);
}

/**
 * Format date range
 */
export function formatDateRange(startDate: Date | string | number, endDate: Date | string | number, language: Language): string {
  const start = typeof startDate === 'string' || typeof startDate === 'number' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' || typeof endDate === 'number' ? new Date(endDate) : endDate;

  // Same day
  if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth() && start.getDate() === end.getDate()) {
    return `${formatDate(start, language)} ${formatTime(start, language)} - ${formatTime(end, language)}`;
  }

  // Different days
  return `${formatDate(start, language)} - ${formatDate(end, language)}`;
}

// ============================================================================
// NUMBER FORMATTING
// ============================================================================

/**
 * Format number according to locale
 */
export function formatNumber(value: number, language: Language, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat(language, options).format(value);
}

/**
 * Format number with compact notation (e.g., 1.2K, 3.4M)
 */
export function formatCompactNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(language, {
    notation: 'compact',
    compactDisplay: 'short'
  }).format(value);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, language: Language, decimals: number = 0): string {
  return new Intl.NumberFormat(language, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

// ============================================================================
// CURRENCY FORMATTING
// ============================================================================

/**
 * Format currency according to locale
 */
export function formatCurrency(amount: number, currency: string, language: Language, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
    ...options
  }).format(amount);
}

/**
 * Format currency with compact notation
 */
export function formatCompactCurrency(amount: number, currency: string, language: Language): string {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
    notation: 'compact',
    compactDisplay: 'short'
  }).format(amount);
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: string, language: Language): string {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
    currencyDisplay: 'symbol'
  }).formatToParts(0).find(part => part.type === 'currency')?.value || currency;
}

// ============================================================================
// PLURALIZATION
// ============================================================================

/**
 * Pluralization rules for different languages
 */
const pluralRules: Record<Language, Intl.PluralRules> = {
  en: new Intl.PluralRules('en'),
  es: new Intl.PluralRules('es'),
  fr: new Intl.PluralRules('fr'),
  de: new Intl.PluralRules('de'),
  ja: new Intl.PluralRules('ja'),
  pt: new Intl.PluralRules('pt')
};

/**
 * Format string with pluralization
 */
export function formatPlural(language: Language, key: string, count: number, replacements?: Record<string, string | number>): string {
  const rule = pluralRules[language].select(count);

  // Get translation for the plural form
  let translation = getTranslation(language, `${key}.${rule}`);

  // Fallback to base key if plural form not found
  if (translation === `${key}.${rule}`) {
    translation = getTranslation(language, key);
  }

  // Replace {count} placeholder
  translation = translation.replace('{count}', String(count));

  // Replace additional placeholders
  if (replacements) {
    Object.entries(replacements).forEach(([placeholder, value]) => {
      translation = translation.replace(`{${placeholder}}`, String(value));
    });
  }
  return translation;
}

/**
 * Simple pluralization helper
 */
export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural;
}

// ============================================================================
// LIST FORMATTING
// ============================================================================

/**
 * Format list of items according to locale
 */
export function formatList(items: string[], language: Language, type: 'conjunction' | 'disjunction' = 'conjunction'): string {
  return new Intl.ListFormat(language, {
    style: 'long',
    type
  }).format(items);
}

// ============================================================================
// UNIT FORMATTING
// ============================================================================

/**
 * Format unit (e.g., "5 kilometers", "3 hours")
 */
export function formatUnit(value: number, unit: Intl.NumberFormatOptions['unit'], language: Language): string {
  return new Intl.NumberFormat(language, {
    style: 'unit',
    unit,
    unitDisplay: 'long'
  }).format(value);
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get translation from translations object
 */
function getTranslation(language: Language, key: string): string {
  // This would normally import from translations.ts
  // Simplified for this example
  const translations: Record<string, any> = {
    en: {
      time: {
        justNow: 'Just now',
        minutesAgo: {
          one: '1 minute ago',
          other: '{count} minutes ago'
        },
        hoursAgo: {
          one: '1 hour ago',
          other: '{count} hours ago'
        },
        daysAgo: {
          one: '1 day ago',
          other: '{count} days ago'
        }
      }
    },
    es: {
      time: {
        justNow: 'Justo ahora',
        minutesAgo: {
          one: 'Hace 1 minuto',
          other: 'Hace {count} minutos'
        },
        hoursAgo: {
          one: 'Hace 1 hora',
          other: 'Hace {count} horas'
        },
        daysAgo: {
          one: 'Hace 1 día',
          other: 'Hace {count} días'
        }
      }
    }
  };
  const keys = key.split('.');
  let value: any = translations[language];
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) return key;
  }
  return value;
}

/**
 * Check if language uses 12-hour time format
 */
export function uses12HourFormat(language: Language): boolean {
  const format = new Intl.DateTimeFormat(language, {
    hour: 'numeric'
  }).resolvedOptions();
  return format.hour12 === true;
}

/**
 * Get first day of week for locale (0 = Sunday, 1 = Monday)
 */
export function getFirstDayOfWeek(language: Language): number {
  // Most European countries start on Monday (1)
  // US, Canada, Japan start on Sunday (0)
  const sundayFirst = ['en', 'ja', 'pt'];
  return sundayFirst.includes(language) ? 0 : 1;
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number, language: Language): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${formatNumber(size, language, {
    maximumFractionDigits: 2
  })} ${units[unitIndex]}`;
}

/**
 * Format duration (e.g., "2h 30m", "1d 5h")
 */
export function formatDuration(seconds: number, language: Language, options: {
  compact?: boolean;
} = {}): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const secs = seconds % 60;
  const parts: string[] = [];
  if (days > 0) {
    parts.push(options.compact ? `${days}d` : formatUnit(days, 'day', language));
  }
  if (hours > 0) {
    parts.push(options.compact ? `${hours}h` : formatUnit(hours, 'hour', language));
  }
  if (minutes > 0) {
    parts.push(options.compact ? `${minutes}m` : formatUnit(minutes, 'minute', language));
  }
  if (secs > 0 && parts.length === 0) {
    parts.push(options.compact ? `${secs}s` : formatUnit(secs, 'second', language));
  }
  return parts.join(' ');
}