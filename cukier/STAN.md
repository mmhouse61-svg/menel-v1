# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-30 21:01

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v33**: https://mmhouse61-svg.github.io/menel-v1/ (repo mmhouse61-svg/menel-v1; push do `main` = wdrożenie, po „wrzuć” od Marcina).
- Wygląd: styl 3 (komiks, fiolet i żółć), czcionka Baloo 2. 13 teł w `public/img/` (mapa miejsc: `ART` w index.html): ławka, sklep, ulica, rynek, dworzec PKP, kościół św. Michała, Czapka, Szuwarek, skansen, Biezdruchowo, Kazimierz, Maciejowa, Letnisko.
- Bohater: 2 pozy (stoi, szuka), zawsze z reklamówką.
- Bez tła (stare sylwetki): kościół Ducha, OKiS, jezioro Dobre, Złotniczki, Wronczyn (wieś, kościół, sklep), Eco Plaża, Stęszewko, Zajazd; cały Poznań (ok. 40 miejsc).
- Źródła grafik: `design/` (poza gitem); generuje Codex (`codex exec`, wbudowane generowanie obrazów, paczki po 5). Linki do zdjęć: `design/zdjecia/szukaj.html`.
- Marcin o stylu 3: „wygląda zajebiście”.
- Gra jak w v30 (tryby, Poznań, zlecenia, pogoda). Niesprawdzone przez Claude na telefonie; ceny na oko.
- Kod: `public/index.html` + `public/sw.js` (podbij wersję w obu, nowe pliki dopisz do PLIKI). [NOTATKI.md](../NOTATKI.md), [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. Pograć w v33 na telefonie (czytelność, bohater, szybkość ładowania) i spisać 3 rzeczy, które wkurzają.
2. Tła pozostałych miejsc Pobiedzisk i okolic (9 + Zajazd).
3. Bohater: idzie, śpi, je, pije oraz warianty ze sprzętem (torba, worek, wózek, rower).
4. Potem etap 3: misje w Poznaniu.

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

- 2026-11-30 — Styl 3 (komiks) zamiast wariantu 1; układ ekranu zostaje (panel po prawej) — Marcinowi podoba się wygląd, przyciski się mieszczą.
- 2026-11-30 — Tła prawdziwych miejsc tylko na podstawie zdjęć, nigdy z samej nazwy — mają być rozpoznawalne.
- 2026-11-30 — Zdjęcia z Google jako wzór do nowych kompozycji (prośba Marcina, ostrzeżony o prawach); autorzy z Wikimedii w menu ☰.
- 2026-11-30 — Bez plakietki „miejsce prawdziwe”; rekord tylko w „Jednym dniu”.

## Parking pomysłów
- Tła Poznania (po sprawdzeniu stylu na telefonie); wariant nocny i deszczowy teł.
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).
- Prawdziwa pogoda z Open-Meteo z wpływem na butelki (część punktu „Pogoda”).

## Blokery / pytania do użytkownika
- Strażnik: znów zamiast grania powstała duża nowa warstwa (grafiki, 3 style w jeden wieczór); przed kolejnymi paczkami pograć.
- Wierność teł (zwłaszcza Maciejowa, Letnisko, Rynek vs opis z fontanną) do oceny Marcina.
- Strażnik: w tej sesji doszły pogoda, zlecenia i cały Poznań, mimo że następnym krokiem było granie; przed etapem 3 najpierw pograć.
- Prawdziwy sklep w Pobiedziskach i jego godziny: czeka na zrzut od Marcina.
- Podróż dalej niż Poznań: kierunek nieustalony.
