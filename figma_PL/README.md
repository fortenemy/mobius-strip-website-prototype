# Figma PL - Dokumentacja Edukacyjna w Języku Polskim

Ten katalog zawiera polskie tłumaczenia dokumentacji systemu designu **wyłącznie do celów edukacyjnych**.

## ⚠️ WAŻNE DLA AGENTÓW AI

**Agenci AI NIE POWINNI używać plików z tego katalogu.**

Wszystkie agenty AI muszą korzystać z wersji angielskiej:
- **Plik dla AI**: `.cursor/rules/figma_design_system.mdc`
- **Ten katalog**: Tylko dla ludzi, do nauki

## Pliki

### `figma_design_system_PL.md`

**Cel**: Kompleksowa dokumentacja systemu designu w języku polskim

**Odbiorcy**: Osoby polskojęzyczne uczące się systemu

**Język**: Polski

**Zawartość**:
- Definicje tokenów (kolory, typografia, odstępy, itp.)
- Architektura biblioteki komponentów
- Specyfikacje frameworków i bibliotek
- Wytyczne zarządzania zasobami
- Dokumentacja systemu ikon
- Podejście do stylowania i metodologie
- Struktura projektu
- Wytyczne integracji Figma

## Dlaczego Ten Katalog Istnieje?

### Cel Edukacyjny

Ten katalog został utworzony, ponieważ:
1. **Łatwiej się uczyć w języku ojczystym** - Polskie tłumaczenie ułatwia zrozumienie złożonych koncepcji
2. **Materiał referencyjny** - Można szybciej znaleźć potrzebne informacje po polsku
3. **Nauka systemu** - Pomaga w zrozumieniu architektury i wzorców projektu

### Nie Jest Używany Przez AI

Agenty AI używają wersji angielskiej ponieważ:
- Angielski jest standardem w programowaniu
- Większość dokumentacji technicznej jest po angielsku
- Modele AI są lepiej wytrenowane na angielskiej terminologii technicznej
- Unika problemów z tłumaczeniem terminów technicznych

## Instrukcje Użytkowania

### Dla Uczących Się (Ludzie)

**✅ MOŻESZ**:
- Czytać `figma_design_system_PL.md` aby zrozumieć system
- Używać tego jako materiału referencyjnego
- Porównywać z wersją angielską dla lepszego zrozumienia
- Dzielić się tym z innymi polskojęzycznymi deweloperami

**❌ NIE POWINIENEŚ**:
- Modyfikować tych plików podczas pracy z kodem
- Wskazywać tych plików agentom AI
- Traktować tego jako źródła prawdy (źródłem prawdy jest wersja angielska)

### Dla Agentów AI

**🚫 NIE UŻYWAJ tego katalogu**

Zawsze używaj: `.cursor/rules/figma_design_system.mdc`

## Synchronizacja z Wersją Angielską

Oba pliki zawierają tę samą informację:

| Angielski (dla AI) | Polski (edukacyjny) |
|-------------------|---------------------|
| `.cursor/rules/figma_design_system.mdc` | `figma_PL/figma_design_system_PL.md` |

**Podczas aktualizacji**:
1. Najpierw zaktualizuj wersję angielską
2. Następnie zaktualizuj polskie tłumaczenie
3. Upewnij się, że obie wersje są zsynchronizowane

## Struktura Katalogów

```
Mobiusstripwebsiteprototype/
├── .cursor/
│   └── rules/
│       └── figma_design_system.mdc    # DLA AI - Angielski
└── figma_PL/
    ├── README.md                       # Ten plik
    └── figma_design_system_PL.md      # DLA LUDZI - Polski
```

## Kluczowe Różnice

| Aspekt | Wersja Angielska | Wersja Polska |
|--------|-----------------|---------------|
| **Odbiorcy** | Agenty AI | Ludzie uczący się |
| **Cel** | Instrukcje operacyjne | Materiał edukacyjny |
| **Użycie** | Aktywne w development | Referencja pasywna |
| **Język** | Angielski techniczny | Polski z wyjaśnieniami |
| **Status** | Źródło prawdy | Tłumaczenie pomocnicze |

## Przykładowe Scenariusze Użycia

### Scenariusz 1: Uczysz się systemu
✅ Otwórz `figma_PL/figma_design_system_PL.md`  
✅ Czytaj po polsku aby zrozumieć koncepcje  
✅ Zobacz przykłady kodu z komentarzami

### Scenariusz 2: Pracujesz z agentem AI
✅ Agent automatycznie używa `.cursor/rules/figma_design_system.mdc`  
❌ Nie wskazuj mu plików z `figma_PL/`  
✅ Jeśli potrzebujesz wyjaśnienia, czytaj polską wersję

### Scenariusz 3: Aktualizacja dokumentacji
1. Zaktualizuj `.cursor/rules/figma_design_system.mdc` (angielski)
2. Zaktualizuj `figma_PL/figma_design_system_PL.md` (polski)
3. Sprawdź czy obie wersje są spójne

## Terminologia

### Dlaczego Niektóre Terminy Są Po Angielsku?

W polskim tłumaczeniu niektóre terminy pozostają po angielsku ponieważ:
- Są powszechnie używane w polskiej branży IT
- Nie mają dobrego polskiego odpowiednika
- Tłumaczenie mogłoby wprowadzić zamieszanie

**Przykłady**:
- `React`, `TypeScript`, `Vite` - nazwy własne
- `component`, `props`, `hook` - terminy branżowe
- `layout`, `grid`, `flexbox` - koncepcje CSS

## Wsparcie i Pytania

### Masz pytania o system designu?
- Sprawdź polską dokumentację: `figma_design_system_PL.md`
- Porównaj z angielską wersją dla większej jasności
- Sprawdź przykłady w kodzie: `src/components/`

### Masz pytania o strukturę dokumentacji?
- Przeczytaj ten README
- Sprawdź `.cursor/rules/README.md`
- Skonsultuj się z zespołem deweloperskim

### Znalazłeś błąd w tłumaczeniu?
- Zgłoś zespołowi
- Zaproponuj poprawkę
- Upewnij się że angielska wersja jest poprawna

## Informacje o Wersji

- **Wersja**: 1.0.0
- **Ostatnia Aktualizacja**: 2025-10-28
- **Tłumaczenie**: Dla celów edukacyjnych
- **Źródło**: `.cursor/rules/figma_design_system.mdc`

## Przydatne Linki

- **Projekt**: Möbius Strip Website Prototype
- **Stack**: React 18 + TypeScript + Vite + Tailwind CSS v4
- **UI Framework**: Radix UI
- **Ikony**: Lucide React

## Licencja i Użycie

Ta dokumentacja jest częścią projektu i podlega tym samym zasadom co reszta kodu.

Polskie tłumaczenie jest udostępniane jako materiał pomocniczy i nie zastępuje oficjalnej dokumentacji angielskiej.

---

**Podsumowanie**:
- 📖 Ten katalog = materiał edukacyjny po polsku
- 🤖 Agenci AI = używają tylko wersji angielskiej
- ✅ Czytaj po polsku, koduj z AI po angielsku
- 🔄 Obie wersje są zsynchronizowane pod względem treści

