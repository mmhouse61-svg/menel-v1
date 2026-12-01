# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-12-01 10:57

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v60** (naprawiony pociąg; v59: modlitwa w 3 kościołach, godziny 12–20; v58: panel zleceń w menu; v57: animacje bohatera, nowy popup zleceń z muzyką; v56: więcej miejsca; v55: poprawiony świt; v54: noc od 19; v53: graffiti Huraganu; v52: 6 chmur, ruch wody; v51: krótsze rowery): https://mmhouse61-svg.github.io/menel-v1/ (repo mmhouse61-svg/menel-v1; push do `main` = wdrożenie, po „wrzuć” od Marcina). Wersja i tryb w menu ☰.
- v51: nowe obrazki z rowerem (`design/styl3/rower2/`). „Szuka, rower+wózek” po 4 przeróbkach ma pełne koło i wózek 2-kołowy, ale rower nadal długawy. Na telefonie nieoceniony.
- Układ jak wariant 1 w kolorach stylu 3: panel w 1 kolumnie, dolny pasek, Titan One.
- v50: nowa mapa (asfalt, medaliony z teł, drzewa i domki `public/img/t/`, chmury, bohater obraca się), więcej ulic i rozsunięte miejsca w mieście, deszcz w oknach czasowych.
- Mapę przed v50 Marcin zaakceptował („super pasuje”). Pogody w grze na telefonie jeszcze nie oglądał.
- Obejrzane na zrzutach: miasto, wsie, Dworzec; 4 dzielnice Poznania nie. Poznań bez teł (emotki w medalionach).
- Grafiki: `codex exec` (wycinanie ffmpeg, PNG; webp nie konwertuje, brak PIL); dźwięki ElevenLabs; źródła w `design/` poza gitem (kopia demo `design/demo-plansza3`, niepotrzebna).
- Kod: `public/index.html` + `public/sw.js` (podbij wersję w obu, nowe pliki do PLIKI). [NOTATKI.md](../NOTATKI.md), [BACKLOG.md](../BACKLOG.md).

## Następny krok
0. Tła Poznania dzielnicami (decyzja 1.12): zacząć od „Dworzec i centrum”, lista w BACKLOG.md „Tła Poznania”.
1. Pograć w v60 na telefonie i spisać 3 rzeczy, które wkurzają (zwłaszcza: długość tras i zmęczenie po rozsunięciu miejsc, częstość deszczu, kratka z ulic, czytelność mapy).
2. Poprawki z tej listy.
3. Bohater: idzie, śpi, je, pije.
4. Potem etap 3: misje w Poznaniu.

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

## Parking pomysłów
- Tła Poznania (po sprawdzeniu stylu na telefonie); osobne nocne tła niepotrzebne (noc i deszcz załatwione nakładką).
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).
- Prawdziwa pogoda z Open-Meteo z wpływem na butelki (część punktu „Pogoda”).

## Blokery / pytania do użytkownika
- Strażnik (1.12, druga sesja): rower i demo nocy zamiast grania; lista 3 uwag nadal nie powstała.
- Strażnik: znów cała sesja to wygląd i dodatki (nowa mapa, chmury, pogoda), a zapisany krok „3 uwagi z grania” nie powstał; kolejne funkcje dopiero po tej liście.
- Do oceny Marcina: rozpoznawalność teł (OKiS zwłaszcza; Maciejowa, Letnisko, Rynek).
- Prawdziwy sklep w Pobiedziskach i jego godziny: czeka na zrzut.
- Podróż dalej niż Poznań: kierunek nieustalony.
