# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-30 18:21

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v30** (GitHub Pages): https://mmhouse61-svg.github.io/menel-v1/, repo mmhouse61-svg/menel-v1. Push do `main` = wdrożenie (do ok. 1 min), po „wrzuć” od Marcina.
- Tryby: „Jeden dzień” i „Bez końca” (cele: buty 40, śpiwór 100, auto 600, kawalerka 2000 zł); zapis automatyczny.
- Ekrany: wsie, Pobiedziska i 5 plansz Poznania (Dworzec, Wilda, Piątkowo, Jeżyce, Rataje; po 8 miejsc i Żabka).
- Poznań: odblokowanie torba + worek + rower z wózkiem; bilet 50 zł albo gapa (30%, mandat 100 zł, koniec w Pobiedziskach).
- Pogoda losowana na dzień (deszcz, upał); sezony nad jeziorami; 16 dźwięków w `public/sfx/`.
- Zlecenia: Zbychu (Letnisko), starsza pani (Rynek), Pan z działki (OKiS, klucz na Biezdruchowie).
- Niesprawdzone: telefon, opłacalność wsi i Poznania (bot chodzi tylko po mieście), kwoty na oko.
- Kod: `public/index.html` + `public/sw.js` (podbij WERSJĘ w obu). [NOTATKI.md](../NOTATKI.md), [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. Pograć w v30 na telefonie (zlecenia i jeden wyjazd do Poznania) i spisać 3 rzeczy, które wkurzają.
2. Poprawki z grania (ceny, czy Poznań się opłaca, opisy miejsc).
3. Potem etap 3: misje w Poznaniu.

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

- 2026-11-30 — Pogoda w grze losowana, bez Open-Meteo (zastępuje „po graniu” dla pogody).
- 2026-11-30 — Zlecenia: naraz jedno, popup, bez łańcuchów i reputacji.
- 2026-11-30 — Poznań: dzielnice w układzie Marcina (lewo Wilda, prawo Piątkowo, góra Jeżyce, dół Rataje); Żabki 6–23, w centrum 24 h.

## Parking pomysłów
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).
- Prawdziwa pogoda z Open-Meteo z wpływem na butelki (część punktu „Pogoda”).

## Blokery / pytania do użytkownika
- Strażnik: w tej sesji doszły pogoda, zlecenia i cały Poznań, mimo że następnym krokiem było granie; przed etapem 3 najpierw pograć.
- Prawdziwy sklep w Pobiedziskach i jego godziny: czeka na zrzut od Marcina.
- Podróż dalej niż Poznań: kierunek nieustalony.
