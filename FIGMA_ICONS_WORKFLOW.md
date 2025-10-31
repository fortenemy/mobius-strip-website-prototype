# 🚀 Najszybszy Workflow Pobierania Ikon z Figma MCP

## ⚡ Metoda 1: Bezpośrednie Kopiowanie Linku (ZALECANE)

### Kroki

1. **W Figma**:
   - Kliknij prawym na ikonę
   - Wybierz **"Copy link"** (lub `Ctrl+L`)

2. **W Cursor**:
   - Wklej link w chat
   - Powiedz: `"Pobierz kod tej ikony z Figma"`
   - AI automatycznie:
     - Wyodrębni `fileKey` i `nodeId` z URL
     - Użyje `get_design_context` z Figma MCP
     - Wygeneruje komponent React z linkiem do SVG
     - Utworzy plik komponentu

### Przykład

```
Link: https://figma.com/design/1hhLo9qadG11KIwHLjrDhL/...?node-id=403-2973

AI robi:
1. Parsuje URL → fileKey: "1hhLo9qadG11KIwHLjrDhL", nodeId: "403:2973"
2. Wywołuje: mcp_Figma_get_design_context(fileKey, nodeId)
3. Otrzymuje kod + link do SVG assetu
4. Tworzy komponent w src/components/figma/
```

---

## 🎯 Metoda 2: Podanie Node ID Bezpośrednio

Jeśli znasz `fileKey` projektu:

1. **W Figma**:
   - Kliknij ikonę
   - W inspektorze znajdź Node ID (np. `403:2973`)
   - Lub w URL po `node-id=`

2. **W Cursor**:

   ```
   Pobierz ikonę z Figma:
   - fileKey: 1hhLo9qadG11KIwHLjrDhL
   - nodeId: 403:2973
   ```

---

## 📦 Metoda 3: Masowe Pobieranie (Dla Bibliotek Ikon)

Jeśli masz całą bibliotekę ikon w jednym frame:

1. **W Figma**:
   - Zaznacz frame z ikonami
   - Kopiuj link do frame'a

2. **W Cursor**:

   ```
   Pobierz wszystkie ikony z tego frame'a Figma:
   [wklej link]
   ```

3. AI użyje `get_metadata` aby zobaczyć wszystkie symbole, potem `get_design_context` dla każdego.

---

## 🔧 Co Robi Figma MCP Automatycznie

### `get_design_context`

- ✅ Generuje kod React/TSX
- ✅ Tworzy linki do SVG assetów (ważne 7 dni)
- ✅ Dodaje pozycjonowanie i style
- ✅ Zwraca metadane (node-id, nazwy)

### Wygenerowany kod zawiera

```tsx
const imgVector = "https://www.figma.com/api/mcp/asset/02732ac3-...";

function FiRrHomeLocationAlt() {
  return (
    <div className="size-[24px]" data-node-id="403:2973">
      <img src={imgVector} />
    </div>
  );
}
```

---

## 💡 Optymalizacje

### A. Lokalne Zapisanie SVG (Długoterminowe)

Po pobraniu z Figma, możesz:

1. Pobrać SVG z linku (ważny 7 dni)
2. Zapisać w `src/assets/icons/`
3. Zaktualizować komponent na lokalny import

```tsx
// Zamiast:
<img src="https://figma.com/api/mcp/asset/..." />

// Użyj:
import iconSvg from '@/assets/icons/home-location-alt.svg';
<img src={iconSvg} />
```

### B. Automatyczne Przetwarzanie

Możesz poprosić AI:

```
1. Pobierz ikonę z Figma [link]
2. Zapisz SVG lokalnie w src/assets/icons/
3. Zaktualizuj komponent żeby używał lokalnego pliku
```

---

## 🎨 Format Komponentu (Zgodny z Projektem)

AI automatycznie generuje komponenty w formacie:

```tsx
// src/components/figma/FiRrHomeLocationAlt.tsx
import { ImageWithFallback } from './ImageWithFallback';

export function FiRrHomeLocationAlt({ 
  width = 24, 
  height = 24,
  className = "",
  ...props 
}) {
  return (
    <div 
      className={`inline-block ${className}`}
      style={{ width, height }}
    >
      <ImageWithFallback src={ASSET_URL} alt="..." />
    </div>
  );
}
```

---

## ⚠️ Ograniczenia

1. **Asset URLs**: Ważne tylko **7 dni** - potem trzeba zapisać lokalnie
2. **Rate Limits**: Figma MCP ma limity API calls
3. **Autoryzacja**: Musisz być zalogowany w Figma Desktop App

---

## 🚀 Najszybszy Workflow - TL;DR

```
1. Figma: Kliknij ikonę → Copy link
2. Cursor: "Pobierz kod tej ikony z Figma [wklej link]"
3. Done! ✨
```

AI robi resztę automatycznie! 🎉
