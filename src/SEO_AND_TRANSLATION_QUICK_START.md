
# SEO & Translation Quick Start Guide

Quick reference for implementing SEO and translations on new pages.

## 🚀 Quick Implementation

### Step 1: Add SEO to Any Page

```tsx
import { SEO } from '../components/SEO'
import { useLanguage } from '../hooks/useLanguage'

function MyPage() {
  const { t } = useLanguage()
  
  return (
    <>
      <SEO
        title="My Page Title - Opener"
        description="Brief description for search engines (150-160 chars)"
        keywords="keyword1, keyword2, keyword3"
        image="https://opener.com/my-page-image.jpg"
      />
      
      {/* Your page content */}
    </>
  )
}
```

### Step 2: Add Translations

**1. Add translation keys to `utils/translations.ts`:**

```typescript
// In each language object (en, es, fr, de, ja, pt)
myPage: {
  title: 'My Page Title',
  subtitle: 'My page subtitle',
  cta: 'Call to Action',
  description: 'Page description'
}
```

**2. Use translations in your component:**

```tsx
function MyPage() {
  const { t } = useLanguage()
  
  return (
    <div>
      <h1>{t.myPage.title}</h1>
      <p>{t.myPage.subtitle}</p>
      <button>{t.myPage.cta}</button>
    </div>
  )
}
```

---

## 📄 Page-Specific Examples

### Browse Page

```tsx
import { SEO } from '../components/SEO'
import { useLanguage } from '../hooks/useLanguage'

export function BrowsePage() {
  const { t } = useLanguage()
  
  return (
    <>
      <SEO
        title={`${t.browse.title} - Opener`}
        description="Discover talented artists looking for opening act opportunities. Browse by genre, location, and availability."
        keywords="browse artists, opening acts, music talent, live music, concert bookings"
      />
      
      <h1>{t.browse.title}</h1>
      {/* Page content */}
    </>
  )
}
```

### Detail Page (Dynamic Content)

```tsx
export function OpeningDetailPage() {
  const { opening } = useOpening() // Your data hook
  const { t } = useLanguage()
  
  return (
    <>
      <SEO
        title={`${opening.title} - ${opening.artist} - Opener`}
        description={opening.description}
        image={opening.image}
        type="article"
        author={opening.artist}
        publishedTime={opening.createdAt}
      />
      
      <h1>{opening.title}</h1>
      {/* Page content */}
    </>
  )
}
```

### Pricing Page

```tsx
export function PricingPage() {
  const { t } = useLanguage()
  
  return (
    <>
      <SEO
        title={`${t.nav.pricing} - Opener`}
        description="Choose the perfect plan for artists and promoters. Flexible pricing for every stage of your music career."
        keywords="pricing, subscription, plans, music platform, artist tools"
      />
      
      <h1>{t.nav.pricing}</h1>
      {/* Page content */}
    </>
  )
}
```

---

## 🎨 Common Patterns

### Pattern 1: Static Page

```tsx
// 1. Add SEO
<SEO title="Page Title - Opener" description="..." />

// 2. Use translations
const { t } = useLanguage()
<h1>{t.section.title}</h1>
```

### Pattern 2: Dynamic Page

```tsx
// 1. Add dynamic SEO
<SEO 
  title={`${item.name} - Opener`}
  description={item.description}
  image={item.image}
/>

// 2. Mix translations with dynamic content
<h1>{t.common.viewing}: {item.name}</h1>
```

### Pattern 3: List Page

```tsx
// 1. Add SEO with count
<SEO 
  title={`${t.browse.title} (${count} ${t.common.results}) - Opener`}
  description={`Browse ${count} opening act opportunities`}
/>

// 2. Use translations for UI
<p>{t.browse.showingResults.replace('{count}', count)}</p>
```

---

## 🌍 Translation Patterns

### Simple Text

```tsx
// Translation file
greeting: 'Hello, welcome!'

// Component
<p>{t.greeting}</p>
```

### With Variables

```tsx
// Translation file
welcome: 'Welcome, {name}!'

// Component
<p>{t.welcome.replace('{name}', user.name)}</p>
```

### Pluralization

```tsx
// Translation file
results: '{count} results'
resultSingular: '1 result'

// Component
<p>{count === 1 ? t.resultSingular : t.results.replace('{count}', count)}</p>
```

### Conditional Text

```tsx
// Translation file
status: {
  active: 'Active',
  pending: 'Pending',
  rejected: 'Rejected'
}

// Component
<Badge>{t.status[item.status]}</Badge>
```

---

## 📋 Checklist for New Pages

### SEO Checklist:
- [ ] Import and add `<SEO />` component
- [ ] Set unique, descriptive title
- [ ] Write 150-160 character description
- [ ] Add 5-10 relevant keywords
- [ ] Provide high-quality image (1200x630px)
- [ ] Set correct `type` (website/article/profile)
- [ ] Test social media preview
- [ ] Verify mobile meta tags

### Translation Checklist:
- [ ] Import `useLanguage` hook
- [ ] Add translation keys to `utils/translations.ts`
- [ ] Translate for all 6 languages (en, es, fr, de, ja, pt)
- [ ] Replace hardcoded text with `t.section.key`
- [ ] Test in all languages
- [ ] Check for text overflow/layout issues
- [ ] Verify special characters display correctly

---

## 🎯 Pro Tips

### SEO:
1. **Unique Titles**: Every page needs a unique title
2. **Keywords**: Use naturally, don't stuff
3. **Images**: Always provide OG image for social shares
4. **Descriptions**: Make them compelling, not just informative
5. **Canonical**: Set for pages with duplicate content

### Translations:
1. **Keys**: Use descriptive, hierarchical keys (`page.section.element`)
2. **Context**: Provide context for translators in comments
3. **Length**: Test with longest translations (German often longest)
4. **Plurals**: Handle singular/plural forms properly
5. **Dates**: Use `Intl.DateTimeFormat` for date localization

---

## 🔧 Utility Functions

### Format Date with Locale

```tsx
function formatDate(date: Date, language: Language) {
  return new Intl.DateTimeFormat(language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

// Usage
<p>{formatDate(new Date(), language)}</p>
```

### Format Currency with Locale

```tsx
function formatCurrency(amount: number, language: Language) {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

// Usage
<p>{formatCurrency(1000, language)}</p>
```

### Get Nested Translation

```tsx
function getTranslation(t: Translations, key: string): string {
  const keys = key.split('.')
  let value: any = t
  
  for (const k of keys) {
    value = value?.[k]
    if (value === undefined) return key
  }
  
  return value
}

// Usage
<p>{getTranslation(t, 'deeply.nested.key')}</p>
```

---

## 🚨 Common Mistakes

### SEO Mistakes:

❌ **Duplicate titles across pages**
```tsx
// Bad
<SEO title="Opener" />
```

✅ **Unique titles**
```tsx
// Good
<SEO title="Browse Artists - Opener" />
```

❌ **Missing descriptions**
```tsx
// Bad
<SEO title="..." />
```

✅ **Always include description**
```tsx
// Good
<SEO title="..." description="..." />
```

### Translation Mistakes:

❌ **Hardcoded text**
```tsx
// Bad
<button>Click Here</button>
```

✅ **Use translations**
```tsx
// Good
<button>{t.common.clickHere}</button>
```

❌ **Missing translations**
```tsx
// Bad - only added to English
en: { myPage: { title: 'Title' } }
```

✅ **All languages**
```tsx
// Good - added to all languages
en: { myPage: { title: 'Title' } }
es: { myPage: { title: 'Título' } }
fr: { myPage: { title: 'Titre' } }
// ... etc
```

---

## 📱 Testing Commands

### Test SEO:
```bash
# View page source
Ctrl+U (Windows/Linux) or Cmd+Option+U (Mac)

# Check meta tags
document.querySelectorAll('meta')

# Check structured data
document.querySelectorAll('script[type="application/ld+json"]')
```

### Test Translations:
```bash
# Switch language in browser console
localStorage.setItem('opener_language', 'es')
location.reload()

# Check current language
localStorage.getItem('opener_language')
```

---

## 🎓 Learning Resources

- **SEO**: [Google Search Central](https://developers.google.com/search)
- **Open Graph**: [ogp.me](https://ogp.me/)
- **Translations**: [React i18n](https://react.i18next.com/)
- **Structured Data**: [schema.org](https://schema.org/)

---

## ✨ Quick Reference

### Import Statements:
```tsx
import { SEO, StructuredData } from '../components/SEO'
import { useLanguage } from '../hooks/useLanguage'
```

### Basic Usage:
```tsx
const { t, language } = useLanguage()

<SEO title="..." description="..." />
<h1>{t.section.title}</h1>
```

### With Structured Data:
```tsx
<SEO title="..." description="..." />
<StructuredData type="Article" data={{...}} />
```

That's it! You're ready to add SEO and translations to any page. 🚀
