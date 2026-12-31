# Oudjaarsborrel 2026 — Sfeer & Jaarquiz

Een stille, gezellige tv-achtergrond zonder externe afhankelijkheden of geluid (zodat Spotify vrij blijft).

## Mapstructuur
```text
├── index.html            # Hoofdpagina (klassieke <script defer>-tags, geen build nodig)
├── .nojekyll             # Directe statische hosting op GitHub Pages
├── css/
│   └── styles.css        # Thema's, quizkaart, adempauze-overlay en instellingenpaneel
└── js/
    ├── config.js         # Kleurthema's, labels, defaults en gedeelde kamerstate
    ├── data-cards.js     # 226 unieke 2026-kaarten (quiz, getal, wist-je-dat, emoji)
    ├── renderers.js      # Canvas-tekenfuncties (kamer, raam, haard, boom, dieren, personen)
    ├── scenes-indoor.js  # 40 unieke binnen-scènes
    ├── scenes-outdoor.js # 20 unieke buiten-scènes (sky / ground / sill)
    └── engine.js         # Deck-engine, shuffle-bags, Wake Lock, loop en UI-besturing
```

## Gebruik
* **Lokaal:** Dubbelklik op `index.html` (werkt ook zonder webserver omdat er geen ES-modules of `fetch()` worden gebruikt).
* **GitHub Pages:** Upload de inhoud van deze map naar een GitHub-repository en zet onder *Settings → Pages* de branch `main` (root `/`) aan. Over `https://` werkt ook de Screen Wake Lock API het betrouwbaarst.

## Sneltoetsen
* `Spatie` — pauze / hervatten
* `←` / `→` — vorige kaart / onthul antwoord of volgende kaart
* `A` — adempauze (met subtiele afteller naar 2027) direct starten
* `M` — willekeurige binnen-scène starten
* `B` — willekeurige buiten-scène starten
* `F` — volledig scherm
* `S` (of `I`) — instellingenpaneel (thema, pixel-art, tempo, adempauzes, categorieën, scènetester)
* `R` — kaarten opnieuw schudden
