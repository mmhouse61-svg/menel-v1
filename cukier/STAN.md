# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-30 wieczór

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v18** (☰ z menu, reset w menu) (GitHub Pages): https://mmhouse61-svg.github.io/menel-v1/, repo mmhouse61-svg/menel-v1 (publiczne). Push do `main` = wdrożenie (~30 s), po „wrzuć” od Marcina.
- **v17 (opublikowana 30.11):** „Bez końca”, cele (buty, śpiwór, auto, kawalerka), zapis gry. Test w Node i zrzuty; ceny celów na oko.
- W v17 jest też (z v16): jedzenie w food trucku Czapka (corndog 4 zł/+40, burger z szarpaną wieprzowiną 7 zł/+70).
- Od v10: sprzęt zostaje na kolejne dni, „Zacznij od zera”, gang kukuriniarzy, rower zużywa 30% sił.
- **v19 nieopublikowana:** kradzież roweru, 6 nowych zdarzeń na polach. 30.11 Marcin grał: „jest ok”.
- Plansza 24×8; nowe: Złotniczki, Wronczyn, Stęszewko, Kajaki Szuwarek (wypożyczalnia), Czapka by Mcwik (food truck).
- Kod: `public/index.html` + `public/sw.js`. Przy zmianie gry podbij WERSJĘ w obu (numer widać w pasku u góry).
- Balans (bot, `node narzedzia/bot.js 600`, ok. 2 min; mierzone przy v12, przed Kajakami i Czapką): bez sprzętu 64 zł, ze wszystkim 95 zł.
- Marcin gra na iPhonie w poziomie; całego dnia nadal nie zagrał.
- Mechanika: [NOTATKI.md](../NOTATKI.md), pomysły: [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. „wrzuć” → publikacja v19.
2. Pograć i spisać, co wkurza (w tym ceny auta i kawalerki).
3. Potem: pociąg do Poznania (M), następnie Poznań (L).

## Decyzje
- 2026-11-30 — Gra trwa dłużej niż dobę: obok „Jednego dnia” tryb „Bez końca” z celami i zapisem (prośba Marcina, świadoma zmiana Kierunku).
- 2026-11-24 — Hosting GitHub Pages, nie Cloudflare — jak gry dziewczynek, zero konfiguracji; wrangler.jsonc zostaje nieużywany.
- 2026-11-24 — PWA wzorowane na grze Róży (sw: najpierw sieć) — sprawdzony wzór.
- 2026-11-24 — Mapa zastąpiona planszą z polami — nie wszystko przez centrum, widać koszt sił.
- 2026-11-24 — Sprzęt skaluje czas i siły; rower+wózek z dopłatą różnicy.
- 2026-11-24 — Kitrunek tylko na ławce, 40 szt., 15% ryzyka.
- 2026-11-24 — Czas płynie co 5 min — plansza ma krótkie kroki.
- 2026-11-26 — Kolejność rozwoju: dopieścić, potem powód żeby wrócić; „więcej życia” po graniu.
- 2026-11-26 — Ceny sprzętu: torba 3, worek 6, wózek 8, rower 12, rower+wózek 18 zł — wg bota.
- 2026-11-26 — Mówimy „przykitraj”, nie „przykituj”.
- 2026-11-30 — Sprzęt zapisany na stałe; „Zacznij od zera” (dwa stuknięcia) kasuje sprzęt, kitrunek i rekord.
- 2026-11-30 — Rower: siły ×0,3, czas ×0,5 — dłuższe trasy.
- 2026-11-30 — Wsie wg OpenStreetMap, 6 kolumn na północnym zachodzie planszy; ilość butelek dobrana na oko.

## Parking pomysłów
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).

## Blokery / pytania do użytkownika
- Strażnik: w tej sesji doszło dużo nowych funkcji i miejsc, a cały dzień nadal nie został zagrany (mimo ustalenia z 26.11); przed pociągiem i Poznaniem trzeba zagrać.
- Pociąg „po kupieniu wszystkich rzeczy ze sklepu”: dalsza podróż za Poznań jeszcze bez ustalonego kierunku.
