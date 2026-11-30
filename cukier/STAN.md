# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-30 17:22

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v26** (GitHub Pages): https://mmhouse61-svg.github.io/menel-v1/, repo mmhouse61-svg/menel-v1 (publiczne). Push do `main` = wdrożenie (~30 s), po „wrzuć” od Marcina.
- Tryby: „Jeden dzień” i „Bez końca” (cele: buty 40, śpiwór 100, auto 600, kawalerka 2000 zł). Zapis automatyczny; ☰ w pasku.
- Dwa ekrany: Pobiedziska (v25, wg mapy Google: Skansen i Letnisko na zachodzie) i wsie; przejście strzałką 60 min pieszo / 30 rower / 10 auto.
- Wsie: Złotniczki (Kajaki, Czapka, Maciejowa Chata), Wronczyn (kościół, sklep ze zwrotem), Stęszewko (Eco Plaża), Zajazd pod Świńskim Ryjem.
- Dźwięki: 16 nagrań z ElevenLabs w `public/sfx/`.
- Sklep w mieście 6–22 (zgadywane), we Wronczynie 7–22, niedz. 8–20. Dzień 1 = dzisiejszy dzień tygodnia.
- Sezony z prawdziwej daty, tylko jeziora: VI–VIII ×1,5, XI–III ×0,5 (zimą jest trudniej).
- Ceny: torba 6, worek 12, wózek 32, rower 60, rower+wózek 90 zł. Omdlenie 3 h, kradną butelki i czasem gotówkę.
- Niesprawdzone: opłacalność wsi (bot chodzi tylko po mieście), dania i modlitwa na oko, w „Jednym dniu” rower praktycznie nieosiągalny.
- Kod: `public/index.html` + `public/sw.js` (podbij WERSJĘ w obu). [NOTATKI.md](../NOTATKI.md), [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. Pograć w v26 na telefonie (2–3 dni „Bez końca”, z dźwiękiem) i spisać 3 rzeczy, które wkurzają.
2. Poprawki z grania (w tym ceny celów i czy wsie się opłacają).
3. Potem: pociąg do Poznania (M), następnie Poznań (L).

## Decyzje
- 2026-11-30 — W pasku tylko ☰; reset w menu, nie na ekranie startowym — robiło się za dużo opcji.
- 2026-11-30 — Z „Więcej życia” zrobione tylko kradzież roweru i zdarzenia; sezony, pogoda, wydarzenia, konkurent, zlecenia czekają na wnioski z grania (sezony zrobione później tego dnia, reszta nadal czeka).
- 2026-11-30 — Sezony zrobione na prośbę Marcina, w najmniejszej wersji (jeziora) — świadomy wyjątek.
- 2026-11-30 — Prawdziwej pogody (Open-Meteo, 52.4775, 17.2877) na razie nie ma — sama ozdoba nic nie daje; jeśli kiedyś, to z jednym efektem i ikonką.
- 2026-11-30 — Gra trwa dłużej niż dobę: obok „Jednego dnia” tryb „Bez końca” z celami i zapisem (prośba Marcina, świadoma zmiana Kierunku).
- 2026-11-24 — Hosting GitHub Pages, nie Cloudflare — jak gry dziewczynek, zero konfiguracji; wrangler.jsonc zostaje nieużywany.
- 2026-11-24 — PWA wzorowane na grze Róży (sw: najpierw sieć) — sprawdzony wzór.
- 2026-11-24 — Mapa zastąpiona planszą z polami — nie wszystko przez centrum, widać koszt sił.
- 2026-11-24 — Sprzęt skaluje czas i siły; rower+wózek z dopłatą różnicy.
- 2026-11-24 — Kitrunek tylko na ławce, 40 szt., 15% ryzyka.
- 2026-11-24 — Czas płynie co 5 min — plansza ma krótkie kroki.
- 2026-11-26 — Kolejność rozwoju: dopieścić, potem powód żeby wrócić; „więcej życia” po graniu.
- 2026-11-26 — Mówimy „przykitraj”, nie „przykituj”.
- 2026-11-30 — Sprzęt zapisany na stałe; „Zacznij od zera” (dwa stuknięcia) kasuje sprzęt, kitrunek i rekord (od v17 też zapisy).
- 2026-11-30 — Rower: siły ×0,3, czas ×0,5 — dłuższe trasy.
- 2026-11-30 — Wsie na osobnym ekranie ze strzałką (zastępuje planszę 24×8), układ z grubsza wg mapy; prośba Marcina.
- 2026-11-30 — Sprzęt droższy: torba 6, worek 12, wózek 32, rower 60, rower+wózek 90 zł — gra była za łatwa (zastępuje ceny z 26.11).
- 2026-11-30 — Pionek 2× wolniej; omdlenie 3 h z ryzykiem okradzenia — gra toczyła się za szybko.
- 2026-11-30 — Dźwięki to nagrania z ElevenLabs, syntezator tylko jako zapas — Marcin chciał prawdziwych dźwięków.

## Parking pomysłów
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).
- Prawdziwa pogoda z Open-Meteo z wpływem na butelki (część punktu „Pogoda”).

## Blokery / pytania do użytkownika
- Strażnik: po v20–v24 doszły jeszcze v25–v26, w tym sezony mimo decyzji „po graniu”, i zaczął się temat pogody; wniosków z grania nadal nie ma, przed kolejnymi dodatkami pograć.
- Prawdziwy sklep w Pobiedziskach i jego godziny: czeka na zrzut od Marcina.
- Pociąg „po kupieniu wszystkich rzeczy ze sklepu”: dalsza podróż za Poznań jeszcze bez ustalonego kierunku.
