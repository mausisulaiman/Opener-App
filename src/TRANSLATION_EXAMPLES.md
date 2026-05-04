
# 🌍 Translation Usage Examples

## Quick Reference Guide

### **1. Basic Usage in Components**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function MyComponent() {
  const { t } = useLanguage();

  return (
    <div>
      <h1>{t.landing.hero.title}</h1>
      <p>{t.landing.hero.subtitle}</p>
      <button>{t.common.save}</button>
    </div>
  );
}
```

### **2. Using the Translate Helper**

```typescript
import { useTranslate } from '../hooks/useLanguage';

function MyComponent() {
  const { translate } = useTranslate();

  return (
    <div>
      <h1>{translate('landing.hero.title')}</h1>
      <p>{translate('landing.hero.subtitle', 'Default fallback text')}</p>
    </div>
  );
}
```

### **3. Accessing Current Language**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function MyComponent() {
  const { language, setLanguage } = useLanguage();

  return (
    <div>
      <p>Current language: {language}</p>
      <button onClick={() => setLanguage('es')}>
        Switch to Spanish
      </button>
    </div>
  );
}
```

### **4. Navigation with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';
import { Link } from 'react-router-dom';

function Navigation() {
  const { t } = useLanguage();

  return (
    <nav>
      <Link to="/">{t.nav.home}</Link>
      <Link to="/browse">{t.nav.browse}</Link>
      <Link to="/messages">{t.nav.messages}</Link>
      <Link to="/dashboard">{t.nav.dashboard}</Link>
    </nav>
  );
}
```

### **5. Buttons with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';
import { Button } from './ui/Button';

function ActionButtons() {
  const { t } = useLanguage();

  return (
    <div>
      <Button>{t.common.save}</Button>
      <Button variant="outline">{t.common.cancel}</Button>
      <Button variant="ghost">{t.common.delete}</Button>
    </div>
  );
}
```

### **6. Forms with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';
import { Input } from './ui/Input';

function SearchForm() {
  const { t } = useLanguage();

  return (
    <form>
      <Input 
        placeholder={t.common.search}
        aria-label={t.common.search}
      />
      <Button type="submit">{t.common.apply}</Button>
    </form>
  );
}
```

### **7. Conditional Rendering Based on Language**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function LanguageSpecificContent() {
  const { language } = useLanguage();

  return (
    <div>
      {language === 'ja' && (
        <p>日本語特有のコンテンツ</p>
      )}
      {language === 'en' && (
        <p>English-specific content</p>
      )}
    </div>
  );
}
```

### **8. Error Messages with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function ErrorDisplay({ error }: { error: string }) {
  const { t } = useLanguage();

  return (
    <div className="error">
      <h3>{t.common.error}</h3>
      <p>{error}</p>
    </div>
  );
}
```

### **9. Loading States with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function LoadingSpinner() {
  const { t } = useLanguage();

  return (
    <div className="loading">
      <div className="spinner" />
      <p>{t.common.loading}</p>
    </div>
  );
}
```

### **10. Accessibility with Translations**

```typescript
import { useLanguage } from '../hooks/useLanguage';

function AccessibleButton() {
  const { t } = useLanguage();

  return (
    <button
      aria-label={t.accessibility.closeMenu}
      title={t.accessibility.closeMenu}
    >
      <X />
    </button>
  );
}
```

---

## Common Patterns

### **Pattern 1: Page Titles**

```typescript
function PageWithTitle() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `${t.nav.dashboard} - Opener`;
  }, [t]);

  return <div>{/* page content */}</div>;
}
```

### **Pattern 2: Dynamic Lists**

```typescript
function FeatureList() {
  const { t } = useLanguage();

  const features = [
    t.landing.features.artists,
    t.landing.features.promoters,
  ];

  return (
    <ul>
      {features.map((feature, i) => (
        <li key={i}>{feature}</li>
      ))}
    </ul>
  );
}
```

### **Pattern 3: Confirmation Dialogs**

```typescript
function DeleteButton() {
  const { t } = useLanguage();

  const handleDelete = () => {
    if (confirm(t.common.confirm)) {
      // Delete action
    }
  };

  return (
    <button onClick={handleDelete}>
      {t.common.delete}
    </button>
  );
}
```

### **Pattern 4: Toast Notifications**

```typescript
function SaveButton() {
  const { t } = useLanguage();

  const handleSave = async () => {
    try {
      await saveData();
      toast.success(t.common.success);
    } catch (error) {
      toast.error(t.common.error);
    }
  };

  return (
    <button onClick={handleSave}>
      {t.common.save}
    </button>
  );
}
```

---

## Advanced Usage

### **Custom Translation Helper**

```typescript
// Create a custom hook for complex translations
function useFormattedTranslation() {
  const { t, language } = useLanguage();

  const formatWithValues = (
    key: string, 
    values: Record<string, string>
  ) => {
    let text = translate(key);
    Object.entries(values).forEach(([key, value]) => {
      text = text.replace(`{${key}}`, value);
    });
    return text;
  };

  return { t, formatWithValues, language };
}

// Usage
function MessageCount() {
  const { formatWithValues } = useFormattedTranslation();

  return (
    <p>
      {formatWithValues('messages.unreadCount', { count: '5' })}
    </p>
  );
}
```

### **Pluralization Helper**

```typescript
function usePlural() {
  const { t, language } = useLanguage();

  const plural = (count: number, singular: string, plural: string) => {
    return count === 1 ? singular : plural;
  };

  return { plural, t };
}

// Usage
function ItemCount({ count }: { count: number }) {
  const { plural } = usePlural();

  return (
    <p>
      {count} {plural(count, 'item', 'items')}
    </p>
  );
}
```

---

## Best Practices Checklist

- ✅ Always use translation keys, never hardcode text
- ✅ Provide fallback text for new/missing translations
- ✅ Keep translation keys organized and nested logically
- ✅ Use descriptive key names (not generic like `text1`, `text2`)
- ✅ Test all languages before deploying
- ✅ Update all languages when adding new keys
- ✅ Use proper grammar and context for each language
- ✅ Consider cultural differences in translations
- ✅ Keep translations concise for UI elements
- ✅ Use professional translation services for production

---

## Quick Migration Guide

### **Before (Hardcoded):**
```typescript
<h1>Welcome to Opener</h1>
<button>Save</button>
<p>Loading...</p>
```

### **After (Translated):**
```typescript
const { t } = useLanguage();

<h1>{t.landing.hero.title}</h1>
<button>{t.common.save}</button>
<p>{t.common.loading}</p>
```

---

## Testing Translations

```typescript
import { render } from '@testing-library/react';
import { LanguageProvider } from '../hooks/useLanguage';

function renderWithLanguage(component: React.ReactElement, language = 'en') {
  return render(
    <LanguageProvider>
      {component}
    </LanguageProvider>
  );
}

test('renders in Spanish', () => {
  const { getByText } = renderWithLanguage(<MyComponent />, 'es');
  expect(getByText('Guardar')).toBeInTheDocument();
});
```
