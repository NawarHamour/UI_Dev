# MetricHub – Analytics-Dashboard

MetricHub ist ein responsives Analytics-Dashboard mit KPI-Karten, Diagrammen und einer filterbaren Bestelltabelle. Das Projekt wurde als Portfolio-Projekt entwickelt und arbeitet vollständig mit lokal generierten Demo-Daten – eine Verbindung zu einem Backend ist nicht nötig.

| Übersicht (hell) | Übersicht (dunkel) |
| --- | --- |
| ![Übersicht im hellen Design](docs/screenshots/dashboard-light.png) | ![Übersicht im dunklen Design](docs/screenshots/dashboard-dark.png) |

| Bestelltabelle | Mobile Ansicht |
| --- | --- |
| ![Bestelltabelle](docs/screenshots/bestellungen.png) | ![Mobile Ansicht mit Seitenleiste](docs/screenshots/mobile.png) |

## Funktionen

- **Übersicht:** vier KPI-Karten (Gesamtumsatz, Bestellungen, Neukunden, Conversion-Rate) mit Trendanzeige gegenüber dem Vorjahr
- **Diagramme:** Umsatzverlauf (Flächendiagramm), Verkäufe nach Kategorie (Balkendiagramm) und Besucherquellen (Donut-Diagramm)
- **Bestelltabelle:** Suche nach Kunde, Produkt oder Bestellnummer, Statusfilter, Sortierung über alle Spalten und Seitennavigation
- **Neueste Bestellungen:** kompakte Vorschau der letzten fünf Bestellungen direkt im Dashboard
- **Hell-/Dunkel-Design:** jederzeit umschaltbar, die Auswahl wird im Browser gespeichert (localStorage)
- **Responsives Layout:** auf Mobilgeräten wird die Seitenleiste zu einem Ausklapp-Menü

## Tech-Stack

| Bereich | Technologie |
| --- | --- |
| Framework | React 18 |
| Build-Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Diagramme | Recharts |
| Icons | lucide-react |

## Voraussetzungen

- Node.js 18 oder neuer
- npm

## Installation & Start

```bash
# 1. Repository klonen
git clone https://github.com/NawarHamour/UI_Dev.git
cd UI_Dev

# 2. Abhängigkeiten installieren
npm install

# 3. Entwicklungsserver starten
npm run dev
```

Die Anwendung ist danach unter [http://localhost:5173](http://localhost:5173) erreichbar.

Production-Build erstellen und lokal testen:

```bash
npm run build     # Build wird nach dist/ geschrieben
npm run preview   # Build lokal anzeigen
```

## Projektstruktur

```
UI_Dev/
├── docs/screenshots/       # Screenshots für diese README
├── public/
│   └── favicon.svg
└── src/
    ├── components/
    │   ├── dashboard/      # KpiCard, ChartCard, Umsatz-/Kategorie-/Besucher-Diagramme
    │   ├── layout/         # Sidebar, Header
    │   ├── orders/         # StatusBadge, Pagination
    │   └── ui/             # ThemeToggle, EmptyState
    ├── data/               # Demo-Daten (deterministisch generiert)
    ├── hooks/              # useLocalStorage (Custom Hook)
    ├── utils/              # Formatierungs-Helfer (de-DE)
    ├── views/              # DashboardView, OrdersView, SettingsView
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Implementierte Konzepte

- **Komponentenarchitektur:** kleine, wiederverwendbare Komponenten mit klaren Zuständigkeiten
- **Custom Hook:** `useLocalStorage` mit Fehlerbehandlung für das Speichern von Einstellungen
- **Datenfluss der Tabelle:** Suche, Filter, Sortierung und Paginierung sind mit `useMemo` verkettet
- **Dark Mode:** umgesetzt über die `class`-Strategie von Tailwind, aktiviert auf dem `<html>`-Element
- **Lokalisierung:** Zahlen und Datumswerte über `Intl.NumberFormat` und `Intl.DateTimeFormat` (de-DE)
- **Barrierefreiheit:** `aria-label`, `aria-current`, beschriftete Eingabefelder und sichtbare Fokuszustände

## Hinweis zu den Daten

Alle angezeigten Zahlen sind Demo-Daten und werden beim Start lokal und deterministisch erzeugt, damit die Ansicht stabil bleibt. Es findet keine Netzwerkkommunikation statt.

## Autorin

**Nawar Hamour** – IT-Entwicklerin (Dortmund)

- GitHub: [github.com/NawarHamour](https://github.com/NawarHamour)
- LinkedIn: [linkedin.com/in/nawar-hamour-b8955a1a4](https://linkedin.com/in/nawar-hamour-b8955a1a4)

## Lizenz

[MIT](LICENSE)
