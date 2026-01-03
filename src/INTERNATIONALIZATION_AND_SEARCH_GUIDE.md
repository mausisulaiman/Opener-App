
# Internationalization & Search Features Guide

## 📚 Overview

Comprehensive guide for internationalization (i18n) utilities and advanced search functionality.

---

## 🌍 Internationalization (i18n)

### Date & Time Formatting

#### Basic Date Formatting

```typescript
import { formatDate, formatTime, formatDateTime } from '../utils/i18n'
import { useLanguage } from '../hooks/useLanguage'

function MyComponent() {
  const { language } = useLanguage()
  const date = new Date('2024-06-15T20:00:00Z')
  
  return (
    <div>
      {/* Full date: "June 15, 2024" */}
      <p>{formatDate(date, language)}</p>
      
      {/* Time: "8:00 PM" */}
      <p>{formatTime(date, language)}</p>
      
      {/* Date and time: "June 15, 2024 at 8:00 PM" */}
      <p>{formatDateTime(date, language)}</p>
    </div>
  )
}
```

#### Custom Date Formats

```typescript
// Short date: "6/15/24"
formatDate(date, language, {
  year: '2-digit',
  month: 'numeric',
  day: 'numeric'
})

// Long date: "Saturday, June 15, 2024"
formatDate(date, language, {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})

// 24-hour time: "20:00"
formatTime(date, language, {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
})
```

#### Relative Time

```typescript
import { formatRelativeTime } from '../utils/i18n'

// "2 hours ago", "in 3 days", "just now"
const relativeTime = formatRelativeTime(date, language)
```

#### Date Ranges

```typescript
import { formatDateRange } from '../utils/i18n'

const startDate = new Date('2024-06-15T20:00:00Z')
const endDate = new Date('2024-06-15T23:00:00Z')

// Same day: "June 15, 2024 8:00 PM - 11:00 PM"
const range = formatDateRange(startDate, endDate, language)
```

---

### Number Formatting

#### Basic Numbers

```typescript
import { formatNumber, formatCompactNumber } from '../utils/i18n'

// Standard: "1,234,567"
formatNumber(1234567, language)

// Compact: "1.2M"
formatCompactNumber(1234567, language)

// With decimals: "1,234.57"
formatNumber(1234.567, language, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})
```

#### Percentages

```typescript
import { formatPercentage } from '../utils/i18n'

// "75%"
formatPercentage(0.75, language)

// "75.50%"
formatPercentage(0.755, language, 2)
```

---

### Currency Formatting

#### Basic Currency

```typescript
import { formatCurrency, formatCompactCurrency, getCurrencySymbol } from '../utils/i18n'

// Standard: "$1,234.56"
formatCurrency(1234.56, 'USD', language)

// Compact: "$1.2K"
formatCompactCurrency(1234.56, 'USD', language)

// Symbol only: "$"
getCurrencySymbol('USD', language)
```

#### Multiple Currencies

```typescript
// US Dollar: "$1,234.56"
formatCurrency(1234.56, 'USD', 'en')

// Euro: "1.234,56 €"
formatCurrency(1234.56, 'EUR', 'de')

// Japanese Yen: "¥1,235"
formatCurrency(1234.56, 'JPY', 'ja')

// British Pound: "£1,234.56"
formatCurrency(1234.56, 'GBP', 'en')
```

---

### Pluralization

#### Basic Pluralization

```typescript
import { formatPlural, pluralize } from '../utils/i18n'

// Using translation keys
// "1 opening" or "5 openings"
formatPlural(language, 'openings', count)

// Simple helper
// "1 item" or "5 items"
pluralize(count, 'item', 'items')
```

#### Translation Setup

```typescript
// utils/translations.ts
export const translations = {
  en: {
    openings: {
      one: '1 opening',
      other: '{count} openings'
    },
    applications: {
      one: '1 application',
      other: '{count} applications'
    }
  },
  es: {
    openings: {
      one: '1 apertura',
      other: '{count} aperturas'
    }
  }
}
```

#### Complex Pluralization

```typescript
// With additional replacements
formatPlural(language, 'results', count, {
  query: 'indie rock'
})

// Translation: "Found {count} results for {query}"
// Output: "Found 5 results for indie rock"
```

---

### List Formatting

```typescript
import { formatList } from '../utils/i18n'

const genres = ['Rock', 'Indie', 'Alternative']

// Conjunction: "Rock, Indie, and Alternative"
formatList(genres, language, 'conjunction')

// Disjunction: "Rock, Indie, or Alternative"
formatList(genres, language, 'disjunction')
```

---

### Unit Formatting

```typescript
import { formatUnit, formatDuration, formatFileSize } from '../utils/i18n'

// Distance: "5 kilometers"
formatUnit(5, 'kilometer', language)

// Duration: "2h 30m" or "2 hours 30 minutes"
formatDuration(9000, language, { compact: true })

// File size: "1.5 MB"
formatFileSize(1572864, language)
```

---

## 🔍 Advanced Search

### Basic Search

```typescript
import { useSearch } from '../hooks/useSearch'

function SearchComponent() {
  const {
    query,
    results,
    loading,
    setQuery,
    search,
  } = useSearch()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    search()
  }

  return (
    <form onSubmit={handleSearch}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <button type="submit">Search</button>
      
      {loading && <p>Searching...</p>}
      
      {results.map(result => (
        <div key={result.id}>
          <h3>{result.title}</h3>
          <p>{result.description}</p>
        </div>
      ))}
    </form>
  )
}
```

---

### Search History

```typescript
const {
  history,
  clearHistory,
  removeFromHistory,
} = useSearch()

// Display recent searches
{history.map(query => (
  <div key={query}>
    <span>{query}</span>
    <button onClick={() => removeFromHistory(query)}>
      Remove
    </button>
  </div>
))}

// Clear all history
<button onClick={clearHistory}>Clear History</button>
```

---

### Search Suggestions

```typescript
const {
  query,
  suggestions,
  setQuery,
} = useSearch()

// Suggestions appear as user types
{suggestions.map(suggestion => (
  <button
    key={suggestion.id}
    onClick={() => setQuery(suggestion.text)}
  >
    {suggestion.text}
    {suggestion.category && (
      <span>{suggestion.category}</span>
    )}
  </button>
))}
```

---

### Search Filters

```typescript
const {
  filters,
  applyFilter,
  removeFilter,
  clearFilters,
} = useSearch()

// Apply filter
<select onChange={(e) => applyFilter('genre', e.target.value)}>
  <option value="">All Genres</option>
  <option value="rock">Rock</option>
  <option value="indie">Indie</option>
</select>

// Display active filters
{Object.entries(filters).map(([key, value]) => (
  <div key={key}>
    {key}: {value}
    <button onClick={() => removeFilter(key)}>×</button>
  </div>
))}

// Clear all filters
<button onClick={clearFilters}>Clear All</button>
```

---

### Autocomplete

```typescript
import { useSearchAutocomplete } from '../hooks/useSearch'

function SearchAutocomplete() {
  const {
    query,
    setQuery,
    suggestions,
    selectedIndex,
    isOpen,
    handleKeyDown,
    selectSuggestion,
  } = useSearchAutocomplete()

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search..."
      />
      
      {isOpen && suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              onClick={() => selectSuggestion(suggestion)}
              className={selectedIndex === index ? 'selected' : ''}
            >
              {suggestion.text}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
```

---

## 👥 Presence System

### Basic Presence

```typescript
import { usePresence } from '../hooks/usePresence'

function PresenceExample() {
  const {
    currentStatus,
    setStatus,
    isUserOnline,
    getOnlineCount,
  } = usePresence()

  return (
    <div>
      <p>Your status: {currentStatus}</p>
      
      <button onClick={() => setStatus('online')}>Online</button>
      <button onClick={() => setStatus('away')}>Away</button>
      <button onClick={() => setStatus('busy')}>Busy</button>
      
      <p>Online users: {getOnlineCount()}</p>
    </div>
  )
}
```

---

### User Presence

```typescript
import { useUserPresence } from '../hooks/usePresence'
import { PresenceIndicator } from '../components/PresenceIndicator'

function UserCard({ userId }: { userId: string }) {
  const presence = useUserPresence(userId)

  return (
    <div>
      <PresenceIndicator
        status={presence?.status || 'offline'}
        showLabel
      />
      {presence?.lastSeen && (
        <p>Last seen: {presence.lastSeen.toLocaleString()}</p>
      )}
    </div>
  )
}
```

---

### Avatar with Presence

```typescript
import { AvatarWithPresence } from '../components/PresenceIndicator'

<AvatarWithPresence
  src="/avatar.jpg"
  alt="John Doe"
  status="online"
  size="lg"
/>
```

---

### Typing Indicators

```typescript
import { useTypingIndicator } from '../hooks/usePresence'

function ChatInput({ threadId }: { threadId: string }) {
  const {
    typingUsers,
    isTyping,
    startTyping,
    stopTyping,
  } = useTypingIndicator(threadId)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    startTyping()
    // Handle input change
  }

  const handleBlur = () => {
    stopTyping()
  }

  return (
    <div>
      <input
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="Type a message..."
      />
      
      {isTyping && (
        <p>{typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...</p>
      )}
    </div>
  )
}
```

---

## 🎯 Complete Examples

### Internationalized Date Display

```typescript
import { formatDate, formatRelativeTime } from '../utils/i18n'
import { useLanguage } from '../hooks/useLanguage'

function ShowDate({ date }: { date: Date }) {
  const { language } = useLanguage()

  return (
    <div>
      <p className="text-sm text-gray-600">
        {formatRelativeTime(date, language)}
      </p>
      <p className="text-xs text-gray-500">
        {formatDate(date, language, {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit'
        })}
      </p>
    </div>
  )
}
```

---

### Internationalized Currency

```typescript
import { formatCurrency } from '../utils/i18n'
import { useLanguage } from '../hooks/useLanguage'

function PriceDisplay({ amount, currency }: { amount: number; currency: string }) {
  const { language } = useLanguage()

  return (
    <span className="text-2xl font-bold">
      {formatCurrency(amount, currency, language)}
    </span>
  )
}
```

---

### Search with Filters

```typescript
import { AdvancedSearch } from '../components/AdvancedSearch'

function SearchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Search Openings</h1>
      <AdvancedSearch />
    </div>
  )
}
```

---

## 📊 Best Practices

### Internationalization

1. **Always use i18n utilities** - Never hardcode date/number formats
2. **Test all languages** - Verify formatting in each supported locale
3. **Handle edge cases** - Account for RTL languages, different calendars
4. **Cache formatters** - Reuse Intl formatters for performance
5. **Provide fallbacks** - Handle missing translations gracefully

### Search

1. **Debounce input** - Prevent excessive API calls
2. **Save history** - Help users find previous searches
3. **Show suggestions** - Guide users to better results
4. **Clear feedback** - Show loading states and empty states
5. **Keyboard navigation** - Support arrow keys and enter

### Presence

1. **Heartbeat system** - Regular status updates
2. **Activity detection** - Auto-away after inactivity
3. **Graceful degradation** - Handle offline scenarios
4. **Privacy controls** - Let users hide status
5. **Efficient updates** - Only update when status changes

---

## 🧪 Testing

### Testing i18n

```typescript
describe('formatDate', () => {
  it('formats date in English', () => {
    const date = new Date('2024-06-15')
    expect(formatDate(date, 'en')).toBe('June 15, 2024')
  })

  it('formats date in Spanish', () => {
    const date = new Date('2024-06-15')
    expect(formatDate(date, 'es')).toBe('15 de junio de 2024')
  })
})
```

### Testing Search

```typescript
describe('useSearch', () => {
  it('saves search to history', () => {
    const { result } = renderHook(() => useSearch())
    
    act(() => {
      result.current.setQuery('indie rock')
      result.current.search()
    })
    
    expect(result.current.history).toContain('indie rock')
  })
})
```

---

## ✨ Summary

You now have:

1. ✅ **Complete i18n System** - Dates, numbers, currencies, pluralization
2. ✅ **Advanced Search** - History, suggestions, filters, autocomplete
3. ✅ **Presence System** - Real-time online/offline status
4. ✅ **Typing Indicators** - Show when users are typing
5. ✅ **Production Ready** - Tested, documented, scalable

Your app is now **globally accessible** and **feature-rich**! 🚀
