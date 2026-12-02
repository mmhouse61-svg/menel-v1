# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-12-01 18:57

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v60**: https://mmhouse61-svg.github.io/menel-v1/ (repo mmhouse61-svg/menel-v1; push do `main` = wdrożenie, po „wrzuć” od Marcina). Wersja w menu ☰.
- Od v51 do v60: krótsze rowery, 6 chmur i ruch wody, graffiti Huraganu, noc, więcej miejsca w pojazdach, animacje bohatera, popup-pas (zlecenia, modlitwa, pociąg) z dźwiękami, panel zleceń w menu, modlitwa w 3 kościołach, Szuwarek i Czapka 12–20, naprawiony pociąg.
- Popup `banner()` jest wspólny dla zleceń, modlitwy i pociągu: po zmianie sprawdzić wszystkie trzy (od v57 do v59 pociąg nie działał).
- Na telefonie Claude nic nie testował; zrzuty z headless Chrome (nagrania wymagają lokalnego serwera, nie file://).
- Poznań: 45 miejsc bez teł (emotki). Plan 5 dzielnic po 9 w [BACKLOG.md](../BACKLOG.md) „Tła Poznania”.
- Grafiki: `codex exec` (wycinanie ffmpeg, `cwebp`); dźwięki ElevenLabs (flow rZ9nVBSBpBzelH0yYYeb, ok. 17 kredytów za efekt); źródła w `design/` poza gitem.
- Kod: `public/index.html` + `public/sw.js` (podbij wersję w obu, nowe pliki do listy w sw.js). [NOTATKI.md](../NOTATKI.md).

## Następny krok
1. **Tła Poznania, „Dworzec i centrum”** (9 miejsc): zdjęcia z Wikimedii, autorzy w menu ☰, wygenerować, pokazać, czekać na „wrzuć”.
2. Kolejne dzielnice: Wilda, Piątkowo, Jeżyce, Rataje.
3. Pograć na telefonie i spisać 3 rzeczy, które wkurzają (długość tras, balans po nowych pojemnościach, noc, czytelność).
4. Misje z backlogu (10 propozycji) po uwagach z grania.

## Decyzje
- 2026-11-30 — Cel „Hulajnoga KuKirin” 1000 zł: szybka jazda, prawie bez zmęczenia, bez miejsca na butelki; bohater pokazuje auto albo hulajnogę (kupione później).
- 2026-11-30 — Kajak w Szuwarku: 20 zł, +50 sił, 9–19 w grze, cały rok (sezon odrzucony — nie dałoby się grać).
- 2026-11-30 — Deszcz jako nakładka CSS; muzyka i deszcz z ElevenLabs, muzyka wyłączana osobno.
- 2026-11-30 — Prawy panel jak w wariancie 1: jedna kolumna, węższy, Titan One (Lilita odpadła: brak polskich znaków; nowe fonty sprawdzać na ĄĘŚŹ); kolory stylu 3 bez zmian.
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

- 2026-11-30 — Zajazd pod Świńskim Ryjem to prawdziwe miejsce (zdjęcie Marcina).
- 2026-11-30 — Baner sklepu we Wronczynie jak w rzeczywistości, z reklamą Maciejowej Chaty, bez numeru telefonu.
- 2026-11-30 — Pola po drodze na wsi bez zabudowań; w mieście osobne wersje.

- 2026-12-01 — Plansza: ciągła rysowana mapa z asfaltem (w Pobiedziskach nie ma bruku na ulicach); odpadły kafle z teksturami (wariant 3). Nie przerabiamy bez uwag z grania.
- 2026-12-01 — Deszcz w losowych oknach czasowych, są dni suche (prośba Marcina).
- 2026-12-01 — Noc jako nakładka w v54: ściemnia się od 18, noc 19–5, plansza jaśniejsza niż miejsca (zastępuje odłożenie na parking).

- 2026-12-01 — Miejsca: rower +30, wózek +30, rower+wózek +60, auto +100 (prośba Marcina); ocenić po graniu, czy nie za łatwo.
- 2026-12-01 — Popup zlecenia w wariancie 3 (pas przez ekran z medalionem), z animacją i muzyką; 10 misji czeka w BACKLOG.md.
- 2026-12-01 — Szuwarek, kajak i Czapka otwarte 12–20 (zastępuje kajak 9–19). Modlitwa w 3 kościołach, raz dziennie łącznie.
- 2026-12-01 — Tła Poznania robimy teraz, dzielnicami, od centrum; Żabki mają jedną wspólną grafikę (zastępuje parking „po sprawdzeniu na telefonie”).

## Parking pomysłów
- Osobne nocne tła niepotrzebne (noc i deszcz załatwione nakładką).
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).
- Prawdziwa pogoda z Open-Meteo z wpływem na butelki (część punktu „Pogoda”).
- Nowy styl przycisków (komiks, nieregularny kształt, wzór od Marcina): 3 warianty A/B/C i demo w `design/demo-buttony/` (warianty.png). Odłożone 2.12 na parking; wrócić po graniu na telefonie.

## Blokery / pytania do użytkownika
- Strażnik (1.12, cały dzień): v51–v60 to same dodatki, lista 3 uwag z grania nadal nie powstała, a przed nią rusza duża praca nad tłami Poznania.
- Strażnik (1.12, druga sesja): rower i demo nocy zamiast grania; lista 3 uwag nadal nie powstała.
- Strażnik: znów cała sesja to wygląd i dodatki (nowa mapa, chmury, pogoda), a zapisany krok „3 uwagi z grania” nie powstał; kolejne funkcje dopiero po tej liście.
- Do oceny Marcina: rozpoznawalność teł (OKiS zwłaszcza; Maciejowa, Letnisko, Rynek).
- Prawdziwy sklep w Pobiedziskach i jego godziny: czeka na zrzut.
- Podróż dalej niż Poznań: kierunek nieustalony.
