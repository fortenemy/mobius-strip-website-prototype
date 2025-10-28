# Zasady Systemu Designu Figma - Prototyp Strony Wstęgi Möbiusa

> **Wyłącznie do celów edukacyjnych**
> Ten dokument jest polskim tłumaczeniem dokumentacji systemu designu dla celów dydaktycznych.
> **WAŻNE: Agenci AI muszą korzystać wyłącznie z wersji angielskiej: `.cursor/rules/figma_design_system.mdc`**
> Ten plik służy jedynie do pomocy w nauce i zrozumieniu systemu przez osoby polskojęzyczne.

## Przegląd Projektu

**Nazwa**: Prototyp Strony Wstęgi Möbiusa  
**Stack technologiczny**: React 18 + TypeScript + Vite  
**Stylowanie**: Tailwind CSS v4 + Zmienne CSS  
**Framework UI**: Prymitywy Radix UI  
**Animacje**: Framer Motion (motion/react)  
**Ikony**: Lucide React  

---

## 1. Definicje Tokenów

### 1.1 Lokalizacja

Tokeny designu są zdefiniowane w dwóch lokalizacjach:

1. **`src/styles/globals.css`** (linie 3-120)
   - Semantyczne tokeny kolorów
   - Wartości specyficzne dla motywu (tryby jasny/ciemny)
   - Właściwości niestandardowe dla tematyzacji komponentów

2. **`src/index.css`** (linie 64-131)
   - Tokeny motywu Tailwind CSS v4
   - Skala typografii
   - Skala odstępów
   - Paleta kolorów (format OKLCH)

### 1.2 Struktura Tokenów

#### Tokeny Kolorów (Semantyczne)

```css
/* src/styles/globals.css */
:root {
  --background: #ffffff;           /* Tło */
  --foreground: oklch(0.145 0 0);  /* Tekst główny */
  --primary: #030213;               /* Kolor podstawowy */
  --primary-foreground: oklch(1 0 0); /* Tekst na tle podstawowym */
  --secondary: oklch(0.95 0.0058 264.53); /* Kolor drugorzędny */
  --secondary-foreground: #030213;  /* Tekst na tle drugorzędnym */
  --muted: #ececf0;                 /* Wyciszony */
  --muted-foreground: #717182;      /* Tekst wyciszony */
  --accent: #e9ebef;                /* Akcent */
  --accent-foreground: #030213;     /* Tekst na akcencie */
  --destructive: #d4183d;           /* Destrukcyjny (błędy) */
  --destructive-foreground: #ffffff; /* Tekst destrukcyjny */
  --border: rgba(0, 0, 0, 0.1);     /* Obramowanie */
  --input: transparent;             /* Tło pola input */
  --ring: oklch(0.708 0 0);         /* Pierścień focus */
}

.dark {
  --background: oklch(0.145 0 0);    /* Ciemne tło */
  --foreground: oklch(0.985 0 0);    /* Jasny tekst */
  /* ... nadpisania trybu ciemnego */
}
```

#### Paleta Kolorów (Format OKLCH)

```css
/* src/index.css - Motyw Tailwind */
:root {
  --color-red-500: oklch(.637 .237 25.331);
  --color-indigo-300: oklch(.785 .115 274.713);
  --color-indigo-400: oklch(.673 .182 276.935);
  --color-indigo-500: oklch(.585 .233 277.117);
  --color-indigo-950: oklch(.257 .09 281.288);
  --color-violet-400: oklch(.702 .183 293.541);
  --color-violet-500: oklch(.606 .25 292.717);
  --color-violet-950: oklch(.283 .141 291.089);
  --color-cyan-400: oklch(.789 .154 211.53);
  --color-cyan-500: oklch(.715 .143 215.221);
  --color-slate-300: oklch(.869 .022 252.894);
  --color-slate-400: oklch(.704 .04 256.788);
  --color-slate-500: oklch(.554 .046 257.417);
  --color-slate-700: oklch(.372 .044 257.287);
  --color-slate-900: oklch(.208 .042 265.755);
  --color-slate-950: oklch(.129 .042 264.695);
}
```

**Użycie w komponentach**:
```tsx
<div className="bg-slate-950 text-indigo-300">
  <span className="text-violet-400">Tekst z gradientem</span>
</div>
```

#### Tokeny Typografii

```css
/* src/index.css */
:root {
  --text-sm: .875rem;     /* Mały tekst */
  --text-base: 1rem;      /* Podstawowy */
  --text-lg: 1.125rem;    /* Duży */
  --text-xl: 1.25rem;     /* Bardzo duży */
  --text-2xl: 1.5rem;     /* 2XL */
  --text-5xl: 3rem;       /* 5XL */
  --text-7xl: 4.5rem;     /* 7XL */
  --font-weight-normal: 400;  /* Normalna waga */
  --font-weight-medium: 500;  /* Średnia waga */
  --tracking-tight: -.025em;  /* Ścisły odstęp liter */
}
```

**Użycie**:
```tsx
<h1 className="text-7xl tracking-tight">Nagłówek</h1>
<p className="text-xl text-slate-300">Tekst treści</p>
```

#### Tokeny Odstępów i Layoutu

```css
/* src/index.css */
:root {
  --spacing: .25rem; /* Jednostka bazowa: 4px */
  --container-lg: 32rem;   /* Kontener duży */
  --container-3xl: 48rem;  /* Kontener 3XL */
  --container-5xl: 64rem;  /* Kontener 5XL */
  --container-7xl: 80rem;  /* Kontener 7XL */
}
```

**Skala odstępów**: Mnożenie `--spacing` przez liczby całkowite (np. `calc(var(--spacing) * 8)`)

**Narzędzia Tailwind**:
```tsx
<div className="px-8 py-12 gap-6 max-w-7xl">
  {/* px-8 = padding-inline: 32px (8 * 4px) */}
</div>
```

#### Tokeny Zaokrąglenia Narożników

```css
:root {
  --radius: 0.625rem; /* Podstawa 10px */
  --radius-sm: calc(var(--radius) - 4px);  /* Mały */
  --radius-md: calc(var(--radius) - 2px);  /* Średni */
  --radius-lg: var(--radius);              /* Duży */
  --radius-xl: calc(var(--radius) + 4px);  /* XL */
  --radius-2xl: 1rem;                      /* 2XL */
  --radius-3xl: 1.5rem;                    /* 3XL */
}
```

#### Tokeny Efektów

```css
:root {
  --blur-sm: 8px;      /* Małe rozmycie */
  --blur-xl: 24px;     /* XL rozmycie */
  --blur-2xl: 40px;    /* 2XL rozmycie */
  --blur-3xl: 64px;    /* 3XL rozmycie */
  --animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
}
```

### 1.3 Transformacja Tokenów

**Integracja z Motywem Tailwind v4**:
Dyrektywa `@theme inline` w `globals.css` łączy tokeny semantyczne z Tailwind:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  /* ... itd */
}
```

To pozwala używać nazw semantycznych w klasach Tailwind:
```tsx
<button className="bg-primary text-primary-foreground">
  Kliknij mnie
</button>
```

---

## 2. Biblioteka Komponentów

### 2.1 Lokalizacja i Struktura

**Ścieżka**: `src/components/`

```
src/components/
├── ui/                    # Prymitywy UI wielokrotnego użytku (bazowane na Radix)
│   ├── button.tsx        # Przycisk
│   ├── card.tsx          # Karta
│   ├── accordion.tsx     # Akordeon
│   ├── dialog.tsx        # Dialog
│   ├── input.tsx         # Pole input
│   ├── select.tsx        # Select
│   ├── switch.tsx        # Przełącznik
│   ├── tooltip.tsx       # Podpowiedź
│   ├── utils.ts          # Funkcja narzędziowa cn()
│   └── ...
├── Hero.tsx              # Sekcje strony
├── About.tsx
├── Properties.tsx
├── Applications.tsx
├── InteractiveMobius.tsx
├── MobiusRibbon.tsx
└── figma/
    └── ImageWithFallback.tsx
```

### 2.2 Architektura Komponentów

#### Wzorzec Prymitywów UI

Wszystkie komponenty UI w `src/components/ui/` podążają za tym wzorcem:

1. **Import prymitywu Radix UI**
2. **Zastosowanie stylów niestandardowych z Tailwind**
3. **Użycie CVA dla wariantów**
4. **Eksport komponentu z typami**

**Przykład: Komponent Przycisk** (`src/components/ui/button.tsx`)

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

// Definicja wariantów używając CVA
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border bg-background hover:bg-accent",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "hover:bg-accent",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3",
        lg: "h-10 px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// Komponent z przekazanym ref i typowanymi props
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
```

**Użycie**:
```tsx
import { Button } from "@/components/ui/button";

<Button variant="outline" size="lg">
  Kliknij mnie
</Button>
```

#### Funkcja Narzędziowa: `cn()`

**Lokalizacja**: `src/components/ui/utils.ts`

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Cel**: Inteligentnie łączy klasy Tailwind, rozwiązując konflikty

**Użycie**:
```tsx
<div className={cn(
  "base-class",
  isActive && "active-class",
  className // Nadpisania dostarczone przez użytkownika
)}>
```

### 2.3 Kompozycja Komponentów

**Komponenty Sekcji Strony** używają prymitywów UI:

```tsx
// src/components/Hero.tsx
import { motion } from 'motion/react';
import { MobiusRibbon } from './MobiusRibbon';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-8">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <h1 className="text-7xl text-white tracking-tight">
            {/* ... */}
          </h1>
          
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg">
            Odkryj Więcej
          </button>
        </motion.div>
        
        <motion.div>
          <MobiusRibbon />
        </motion.div>
      </div>
    </section>
  );
}
```

### 2.4 Wytyczne dla Komponentów

**Podczas tworzenia nowych komponentów z projektów Figma**:

1. ✅ Używaj prymitywów Radix UI dla elementów interaktywnych
2. ✅ Definiuj warianty z CVA jeśli komponent ma wiele stylów
3. ✅ Używaj narzędzia `cn()` do łączenia className
4. ✅ Stosuj tokeny semantyczne kolorów (`bg-primary`, `text-foreground`)
5. ✅ Używaj skali odstępów Tailwind (`px-6`, `py-3`, `gap-4`)
6. ✅ Dodawaj typy TypeScript dla props
7. ✅ Eksportuj zarówno komponent jak i warianty (jeśli dotyczy)

**Antywzorce**:
- ❌ Nie używaj stylów inline (używaj klas Tailwind)
- ❌ Nie hardkoduj kolorów (używaj tokenów)
- ❌ Nie twórz własnych plików CSS per komponent

---

## 3. Frameworki i Biblioteki

### 3.1 Stos Główny

| Biblioteka | Wersja | Cel |
|-----------|--------|-----|
| React | 18.3.1 | Framework UI |
| TypeScript | Najnowsza | Bezpieczeństwo typów |
| Vite | 6.3.5 | Narzędzie budowania |
| Tailwind CSS | 4.0.0 | Stylowanie |
| @tailwindcss/vite | 4.0.0 | Integracja Tailwind v4 |

### 3.2 Biblioteki UI

| Biblioteka | Wersja | Cel |
|-----------|--------|-----|
| @radix-ui/* | ~1.1-2.2 | Prymitywy UI bez stylów |
| class-variance-authority | 0.7.1 | Zarządzanie wariantami |
| clsx | Najnowsza | Klasy warunkowe |
| tailwind-merge | Najnowsza | Deduplikacja klas |

**Używane Komponenty Radix UI**:
- Accordion, Alert Dialog, Avatar, Checkbox, Collapsible
- Context Menu, Dialog, Dropdown Menu, Hover Card
- Label, Menubar, Navigation Menu, Popover, Progress
- Radio Group, Scroll Area, Select, Separator, Slider
- Switch, Tabs, Toggle, Tooltip

### 3.3 Animacje i Ikony

| Biblioteka | Wersja | Cel |
|-----------|--------|-----|
| motion | Najnowsza | Framer Motion (animacje) |
| lucide-react | 0.487.0 | Biblioteka ikon |

### 3.4 Konfiguracja Budowania

**Plik**: `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: '/index.html',
    host: true,
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
});
```

**Kluczowe funkcje**:
- SWC dla szybkiej kompilacji React
- Alias `@` dla importów `./src`
- Serwer dev na porcie 3000
- Nowoczesny target ESNext

---

## 4. Zarządzanie Zasobami

### 4.1 Przechowywanie Zasobów

**Aktualnie brak dedykowanego folderu zasobów**. Zasoby powinny być umieszczane w:

```
src/assets/
├── images/   # Obrazy
├── videos/   # Wideo
└── fonts/    # Czcionki
```

### 4.2 Wzorzec Importu Zasobów

```tsx
// Importy statyczne (zalecane dla małych zasobów)
import logo from '@/assets/images/logo.svg';

<img src={logo} alt="Logo" />
```

### 4.3 Wzorzec Komponentu Obrazu

**Obsługa fallback** (`src/components/figma/ImageWithFallback.tsx`):

```tsx
import { useState } from 'react';

export function ImageWithFallback({ 
  src, 
  fallback, 
  alt, 
  ...props 
}: ImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallback)}
    />
  );
}
```

### 4.4 Wytyczne Optymalizacji

**Dla zasobów eksportowanych z Figma**:

1. **Obrazy**: Eksportuj jako WebP lub zoptymalizowany PNG/JPEG
2. **SVG**: Inline dla ikon, import dla ilustracji
3. **Obrazy responsywne**: Używaj klas responsywnych Tailwind

```tsx
<img
  src={image}
  className="w-full h-auto object-cover"
  loading="lazy"
/>
```

---

## 5. System Ikon

### 5.1 Biblioteka

**Lucide React** (v0.487.0)  
- Ponad 1000 ikon
- Możliwość tree-shaking
- Spójny domyślny rozmiar 24x24
- W pełni konfigurowalne przez props

### 5.2 Wzorzec Importu

```tsx
import { ArrowDown, Menu, X, ChevronRight } from 'lucide-react';

export function Example() {
  return (
    <div>
      <ArrowDown className="w-6 h-6 text-indigo-400" />
      <Menu size={24} color="currentColor" />
      <ChevronRight strokeWidth={2} />
    </div>
  );
}
```

### 5.3 Stylowanie Ikon

**Przez klasy Tailwind** (zalecane):
```tsx
<Icon className="w-6 h-6 text-primary" />
```

**Przez props**:
```tsx
<Icon size={20} color="#667085" strokeWidth={1.5} />
```

### 5.4 Często Używane Ikony

- Nawigacja: `Menu`, `X`, `ChevronDown`, `ArrowRight`
- UI: `Check`, `Plus`, `Minus`, `Search`
- Akcje: `Edit`, `Trash`, `Download`, `Upload`
- Status: `AlertCircle`, `CheckCircle`, `Info`, `XCircle`

### 5.5 Konwencja Nazewnictwa Ikon

Ikony Lucide używają nazewnictwa **PascalCase**:
- `ArrowDown` ✅ (nie `arrow-down`)
- `ChevronRight` ✅
- `AlertCircle` ✅

**Przeglądaj ikony**: https://lucide.dev/icons

---

## 6. Podejście do Stylowania

### 6.1 Metodologia CSS

**Utility-first z Tailwind CSS v4**

**Podstawowe zasady**:
1. Używaj klas narzędziowych Tailwind do całego stylowania
2. Tokeny semantyczne kolorów dla tematyzacji
3. Responsywny design z prefiksami breakpoint
4. Tryb ciemny przez wariant klasy `.dark`

### 6.2 Style Globalne

**Lokalizacja**: `src/styles/globals.css`

**Zawartość**:
1. Definicje tokenów designu (`:root`, `.dark`)
2. Mapowanie motywu Tailwind (`@theme inline`)
3. Resety elementów bazowych (`@layer base`)
4. Domyślne style typografii

**Import**: `src/main.tsx` → `import "./index.css"` (który zawiera globals.css przez Tailwind)

### 6.3 Konfiguracja Tailwind

**Nie potrzeba `tailwind.config.js`** - Tailwind v4 używa konfiguracji opartej na CSS

**Konfiguracja znajduje się w**:
- `src/index.css` (tokeny motywu)
- `src/styles/globals.css` (tokeny semantyczne)

### 6.4 Responsywny Design

**Breakpointy** (domyślne Tailwind):
```css
sm: 640px   /* @media (width >= 40rem) */
md: 768px   /* @media (width >= 48rem) */
lg: 1024px  /* @media (width >= 64rem) */
xl: 1280px  /* @media (width >= 80rem) */
2xl: 1536px
```

**Użycie**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Responsywna siatka */}
</div>

<h1 className="text-5xl md:text-7xl">
  {/* Responsywna typografia */}
</h1>
```

### 6.5 Tryb Ciemny

**Aktywacja**: Dodaj klasę `.dark` do elementu root

```tsx
<html className="dark">
  {/* Wszystkie dzieci używają tokenów trybu ciemnego */}
</html>
```

**Użycie**:
```tsx
// Automatycznie przez tokeny semantyczne
<div className="bg-background text-foreground">
  {/* Jasny: białe tło, ciemny tekst */}
  {/* Ciemny: ciemne tło, jasny tekst */}
</div>

// Manualny wariant dark
<div className="bg-white dark:bg-slate-900">
  {/* Nadpisanie tokenów semantycznych jeśli potrzebne */}
</div>
```

### 6.6 Animacje

**Framer Motion** dla złożonych animacji:

```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Treść
</motion.div>
```

**Przejścia Tailwind** dla prostych efektów:

```tsx
<button className="transition-all duration-300 hover:scale-110">
  Najedź na mnie
</button>
```

### 6.7 Wzorce Gradientów

**Gradienty tekstowe**:
```tsx
<span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
  Tekst z Gradientem
</span>
```

**Gradienty tła**:
```tsx
<div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950">
  {/* Ciemne tło z gradientem */}
</div>
```

**Z przezroczystością**:
```tsx
<div className="bg-gradient-to-r from-indigo-500/20 to-violet-500/20">
  {/* Gradient z 20% przezroczystości */}
</div>
```

### 6.8 Efekty Rozmycia

**Rozmycie tła**:
```tsx
<div className="backdrop-blur-sm bg-slate-900/50">
  {/* Efekt matowej szyby */}
</div>
```

**Rozmycie elementu**:
```tsx
<div className="blur-3xl bg-indigo-500/20 rounded-full">
  {/* Efekt rozmytej poświaty */}
</div>
```

---

## 7. Struktura Projektu

### 7.1 Organizacja Katalogów

```
Mobiusstripwebsiteprototype/
├── .cursor/
│   └── rules/
│       └── figma_design_system.mdc    # Plik angielski (dla AI)
├── figma_PL/
│   └── figma_design_system_PL.md      # Tłumaczenie polskie (edukacja)
├── node_modules/
├── src/
│   ├── components/
│   │   ├── ui/                        # Komponenty Radix UI + Tailwind
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── ...
│   │   │   └── utils.ts
│   │   ├── figma/                     # Narzędzia specyficzne dla Figma
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Hero.tsx                   # Sekcje strony
│   │   ├── About.tsx
│   │   ├── Properties.tsx
│   │   ├── Applications.tsx
│   │   ├── InteractiveMobius.tsx
│   │   └── MobiusRibbon.tsx
│   ├── guidelines/
│   │   └── Guidelines.md
│   ├── styles/
│   │   └── globals.css                # Tokeny + style bazowe
│   ├── App.tsx                        # Komponent główny
│   ├── main.tsx                       # Punkt wejścia
│   └── index.css                      # Dyrektywy Tailwind + motyw
├── index.html                          # Szablon HTML
├── package.json
├── vite.config.ts
├── README.md
└── Attributions.md
```

### 7.2 Wzorce Importu

**Alias ścieżki** (`@` = `./src`):

```tsx
// ✅ Zalecane
import { Button } from '@/components/ui/button';
import { Hero } from '@/components/Hero';
import { cn } from '@/components/ui/utils';

// ❌ Unikaj względnych importów dla głębokich ścieżek
import { Button } from '../../components/ui/button';
```

### 7.3 Organizacja Komponentów

**Sekcje oparte na funkcjach**: `src/components/*.tsx`  
**Prymitywy wielokrotnego użytku**: `src/components/ui/*.tsx`  
**Narzędzia Figma**: `src/components/figma/*.tsx`

**Konwencje nazewnictwa**:
- Komponenty: `PascalCase.tsx`
- Narzędzia: `camelCase.ts`
- Style: `kebab-case.css`

### 7.4 Zasady Nazewnictwa Plików

| Typ | Wzorzec | Przykład |
|-----|---------|----------|
| Komponent React | PascalCase | `Hero.tsx`, `MobiusRibbon.tsx` |
| Komponent UI | PascalCase | `button.tsx`, `card.tsx` |
| Narzędzie | camelCase | `utils.ts` |
| Styl | kebab-case | `globals.css` |
| Konfiguracja | kebab-case | `vite.config.ts` |

---

## 8. Wytyczne Integracji Figma

### 8.1 Proces Przekazywania Projektu

**Podczas otrzymywania projektów z Figma**:

1. **Wyodrębnij tokeny designu**
   - Kolory → Dodaj do `globals.css` jako zmienne CSS
   - Typografia → Dodaj do motywu `index.css`
   - Odstępy → Użyj istniejącej skali `--spacing` lub dodaj nowe tokeny

2. **Tworzenie komponentów**
   - Sprawdź czy istnieje prymityw Radix UI
   - Utwórz w `src/components/ui/` jeśli wielokrotnego użytku
   - Użyj CVA dla wariantów
   - Zastosuj narzędzia Tailwind do stylowania

3. **Eksport zasobów**
   - Ikony → Użyj odpowiednika Lucide lub importuj SVG
   - Obrazy → Eksportuj jako WebP, umieść w `src/assets/images/`
   - Optymalizuj dla wydajności web

### 8.2 Ekstrakcja Kolorów

**Kolor Figma → token CSS**:

1. Konwertuj do OKLCH (preferowane) lub hex
2. Dodaj do `src/styles/globals.css`:

```css
:root {
  --your-color-name: oklch(0.5 0.1 200);
}
```

3. Dodaj do mapowania motywu:

```css
@theme inline {
  --color-your-color-name: var(--your-color-name);
}
```

4. Użyj w komponentach:

```tsx
<div className="bg-your-color-name text-white">
```

### 8.3 Mapowanie Typografii

**Styl tekstu Figma → klasa Tailwind**:

| Figma | Tailwind | Token |
|-------|----------|-------|
| Display/Duży | `text-7xl` | `--text-7xl` (4.5rem) |
| Nagłówek 1 | `text-5xl` | `--text-5xl` (3rem) |
| Nagłówek 2 | `text-2xl` | `--text-2xl` (1.5rem) |
| Nagłówek 3 | `text-xl` | `--text-xl` (1.25rem) |
| Treść/Duża | `text-lg` | `--text-lg` (1.125rem) |
| Treść | `text-base` | `--text-base` (1rem) |
| Mała | `text-sm` | `--text-sm` (0.875rem) |

**Wagi czcionki**:
- Normalna → `font-normal` (400)
- Średnia → `font-medium` (500)

### 8.4 Tłumaczenie Odstępów

**Figma px → klasa Tailwind**:

| Figma | Tailwind | Obliczone |
|-------|----------|-----------|
| 4px | `p-1` / `gap-1` | `calc(var(--spacing) * 1)` |
| 8px | `p-2` / `gap-2` | `calc(var(--spacing) * 2)` |
| 12px | `p-3` / `gap-3` | `calc(var(--spacing) * 3)` |
| 16px | `p-4` / `gap-4` | `calc(var(--spacing) * 4)` |
| 24px | `p-6` / `gap-6` | `calc(var(--spacing) * 6)` |
| 32px | `p-8` / `gap-8` | `calc(var(--spacing) * 8)` |
| 48px | `p-12` / `gap-12` | `calc(var(--spacing) * 12)` |

### 8.5 Warianty Komponentów

**Gdy Figma pokazuje warianty przycisku**:

```tsx
const buttonVariants = cva("base-classes", {
  variants: {
    variant: {
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      outline: "border border-primary text-primary",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-6 text-base",
      lg: "h-12 px-8 text-lg",
    },
  },
});
```

### 8.6 Najlepsze Praktyki

**RÓB**:
- ✅ Używaj istniejących tokenów designu gdy to możliwe
- ✅ Dodawaj nowe tokeny dla unikalnych kolorów/rozmiarów
- ✅ Używaj Radix UI dla interaktywnych komponentów
- ✅ Stosuj klasy responsywne dla designu mobile-first
- ✅ Używaj motion/react dla złożonych animacji
- ✅ Eksportuj zasoby w nowoczesnych formatach (WebP, SVG)

**NIE RÓB**:
- ❌ Hardkoduj wartości pikseli inline
- ❌ Używaj wartości arbitralnych `[#ff0000]` dla popularnych kolorów
- ❌ Twórz własne pliki CSS per komponent
- ❌ Ignoruj dostępności (używaj prymitywów Radix)
- ❌ Pomijaj rozważania trybu ciemnego

---

## 9. Workflow Deweloperski

### 9.1 Uruchamianie Projektu

```bash
# Instalacja zależności
npm install

# Start serwera dev (port 3000)
npm run dev

# Budowanie dla produkcji
npm run build
```

### 9.2 Dodawanie Nowych Komponentów

1. **Utwórz plik komponentu**:
```bash
touch src/components/ui/new-component.tsx
```

2. **Implementuj używając wzorca**:
```tsx
import * as React from "react";
import { cn } from "./utils";

interface NewComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "primary";
}

export function NewComponent({ 
  className, 
  variant = "default",
  ...props 
}: NewComponentProps) {
  return (
    <div
      className={cn(
        "base-classes",
        variant === "primary" && "primary-classes",
        className
      )}
      {...props}
    />
  );
}
```

3. **Eksportuj z barrel** (jeśli tworzysz index):
```tsx
// src/components/ui/index.ts
export { NewComponent } from './new-component';
```

### 9.3 Testowanie Zmian UI

**Narzędzia deweloperskie przeglądarki**:
- Używaj React DevTools do inspekcji drzewa komponentów
- Tailwind DevTools do wizualizacji klas
- Sprawdzaj responsywny design w różnych widokach

**Live reload**: Vite HMR natychmiast aktualizuje zmiany

---

## 10. Szybka Referencja

### 10.1 Częste Wzorce

**Przycisk z gradientem**:
```tsx
<button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg text-white hover:shadow-lg transition-all">
  Kliknij mnie
</button>
```

**Karta z glassmorphism**:
```tsx
<div className="p-6 bg-slate-900/50 backdrop-blur-sm border border-indigo-500/30 rounded-2xl">
  Treść
</div>
```

**Animowane wejście**:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Treść
</motion.div>
```

**Responsywna siatka**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### 10.2 Podstawowe Komendy

```bash
npm run dev          # Start serwera dev
npm run build        # Budowanie dla produkcji
npm install <pkg>    # Dodaj zależność
```

### 10.3 Ściągawka Kluczowych Plików

| Plik | Cel |
|------|-----|
| `src/styles/globals.css` | Tokeny designu (kolory, semantyczne) |
| `src/index.css` | Motyw Tailwind (typografia, odstępy) |
| `src/components/ui/` | Prymitywy UI wielokrotnego użytku |
| `src/components/*.tsx` | Sekcje stron |
| `src/App.tsx` | Komponent główny |
| `vite.config.ts` | Konfiguracja budowania |

---

## 11. Instrukcje dla Agentów AI

**⚠️ UWAGA: Ten dokument jest TYLKO dla celów edukacyjnych**

**Agenci AI NIE POWINNI używać tego pliku**. Wszystkie agenty AI muszą korzystać z wersji angielskiej:
- **Plik dla AI**: `.cursor/rules/figma_design_system.mdc`
- **Ten plik (PL)**: Tylko do nauki i zrozumienia przez ludzi

**Podczas integracji projektów Figma, agenty AI powinny**:

1. **Zawsze używać dokumentacji angielskiej** jako źródła prawdy
2. **Nie modyfikować** plików `figma_PL/` (tylko edukacyjne)
3. **Podążać za istniejącymi wzorcami** dla spójności
4. **Używać tokenów semantycznych** zamiast wartości zakodowanych na stałe
5. **Preferować prymitywy Radix UI** dla interaktywnych komponentów
6. **Stosować klasy responsywne** dla designu mobile-first
7. **Testować tryb ciemny** przez przełączanie klasy `.dark`
8. **Optymalizować zasoby** przed importem
9. **Dokumentować nowe tokeny** jeśli dodajesz do systemu designu
10. **Utrzymywać typy TypeScript** dla wszystkich komponentów

---

**Ostatnia Aktualizacja**: 2025-10-28  
**Wersja**: 1.0.0  
**Utrzymywane przez**: Agenty AI (Cursor) - wersja angielska  
**Tłumaczenie**: Dla celów edukacyjnych

