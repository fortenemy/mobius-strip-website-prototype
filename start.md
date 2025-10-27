# Instrukcja Uruchamiania Aplikacji

## Wymagania wstępne

Upewnij się, że masz zainstalowane:
- **Node.js** (wersja 18 lub nowsza) - [pobierz tutaj](https://nodejs.org/)
- **npm** (zwykle dołączony do Node.js)
- **Google Chrome** - [pobierz tutaj](https://www.google.com/chrome/)

## Kroki uruchomienia

### 1. Instalacja zależności (pierwsza instalacja lub po zmianach w package.json)

Otwórz terminal w katalogu projektu i wykonaj polecenie:

```bash
npm install
```

> **Uwaga:** Ten krok zajmuje zwykle kilka minut przy pierwszej instalacji.

### 2. Uruchomienie serwera deweloperskiego

Po zakończeniu instalacji, uruchom serwer deweloperski komendą:

```bash
npm run dev
```

Po uruchomieniu, w konsoli zobaczysz informacje podobne do:
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

### 3. Otwieranie w Google Chrome

#### Opcja A - Automatyczne otwieranie
Aplikacja powinna **automatycznie otworzyć się** w przeglądarce po uruchomieniu `npm run dev`.

#### Opcja B - Ręczne otwieranie
Jeśli aplikacja nie otworzyła się automatycznie:

1. Skopiuj adres z konsoli: `http://localhost:3000/`
2. Otwórz **Google Chrome**
3. Wklej adres w pasku adresu i naciśnij **Enter**

### 4. Sprawdzenie, czy aplikacja działa

Po otwarciu w Chrome, powinieneś zobaczyć stronę "Möbius Strip Website Prototype". Jeśli strona się ładuje, oznacza to, że wszystko działa poprawnie!

## Dostęp do aplikacji

- **URL lokalny:** http://localhost:3000/
- **Port:** 3000
- **Środowisko:** Development (mode deweloperski)

## Rozwiązywanie problemów

### Port 3000 jest już zajęty
Jeśli zobaczysz błąd że port jest zajęty, możesz zmienić port w pliku `vite.config.ts`:

```typescript
server: {
  port: 3001, // lub inny dostępny port
}
```

### Nie można połączyć się z serwerem
1. Upewnij się, że serwer deweloperski jest uruchomiony (`npm run dev`)
2. Sprawdź, czy nie masz firewall blokującego połączenia lokalne
3. Upewnij się, że używasz dokładnego adresu z konsoli (sprawdź port!)

### Aplikacja nie ładuje się poprawnie
1. Sprawdź konsolę przeglądarki (F12) pod kątem błędów
2. Upewnij się, że wszystkie zależności są zainstalowane (`npm install`)
3. Spróbuj zatrzymać serwer (Ctrl+C) i uruchomić ponownie (`npm run dev`)

### Komenda "npm: command not found"
Jeśli otrzymujesz ten błąd, oznacza to, że Node.js nie jest zainstalowany lub nie jest dodany do PATH. Pobierz i zainstaluj Node.js z oficjalnej strony.

## Zatrzymywanie serwera

Aby zatrzymać serwer deweloperski, naciśnij **Ctrl+C** w terminalu.

## Dodatkowe informacje

- Aplikacja działa w trybie **Hot Module Replacement (HMR)** - zmiany w kodzie będą widoczne natychmiast bez odświeżania strony
- Pliki źródłowe znajdują się w katalogu `src/`
- Build produkcyjny można utworzyć komendą `npm run build`

---

**Utworzono:** Instrukcja dla aplikacji Möbius Strip Website Prototype  
**Ostatnia aktualizacja:** $(date +"%Y-%m-%d")

