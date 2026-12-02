# Stan projektu: Uliczny Wojownik (dawniej Menel: Pobiedziska)
Zaktualizowano: 2026-12-02, po v86

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v86**: https://mmhouse61-svg.github.io/menel-v1/ (repo mmhouse61-svg/menel-v1; push do `main` = wdrożenie, po „wrzuć”/„wdrażaj” od Marcina). Wersja w menu ☰.
- v61–v66: wszystkie 45 teł Poznania (5 dzielnic + Giełda na Bema ze zdjęcia Marcina), autorzy zdjęć w zakładce Grafiki. Źródła i arkusze w `design/poznan/` poza gitem.
- v67–v70: koniec migania na telefonie (plansza w warstwach, pauza animacji i lekki render w trakcie chodzenia, `LITE`); Marcin potwierdził, że działa.
- v71–v72: 33 zlecenia (3 stare + 10 wiejskich + 20 poznańskich, część między dzielnicami); silnik: kind carry/fetch/find/bring w `QUESTS`.
- v73–v78: osiągnięcia (20) i statystyki (localStorage `menel_stats`), menu ☰ w jednej kolumnie z „Wróć do gry” na górze, okno Progres z zakładkami Osiągnięcia / Statystyki / Zlecenia (po 3 w rzędzie, klik = opis) / Grafiki. v79: dziennik 10 wpisów, widoczne 3, reszta do przewinięcia.
- v80: strój Mikołaja (zakładka Stroje, `public/img/mikolaj-*`; skrypty gen.sh/fit.py w `design/mikolaj/`). v81: Asortyment (zdejmowanie sprzętu, tylko wygląd). v82: easter egg, 7 stuknięć w linijkę wersji w ☰ daje KuKirina; Marcin potwierdził, że działa.
- v83–v84: Poznań ma bloki z wielkiej płyty i układ wg prawdziwej mapy (Warta, Malta, Rusałka, mosty); podgląd `design/mapa/poznan-v84.png` (Kopiec w starym miejscu). Warta nie łączy się ciągle między planszami.
- v85–v86: nowa nazwa „Uliczny Wojownik” (pod ikoną „Wojownik”), animowany ekran główny z golfem, rysowane ikony; demo w `design/demo-start/`. Na telefonie niepotwierdzone.
- Kod wypchnięty na GitHub (2.12). Folder `design/` (508 MB: zdjęcia źródłowe, demo przycisków A/B/C, projekt osiągnięć) jest tylko lokalnie, poza gitem; warto zrobić kopię.
- Na telefonie Claude nic nie testował (Marcin sprawdza sam); testy w Chrome (kod, headless zrzuty z lokalnego serwera).
- Kod: `public/index.html` + `public/sw.js` (podbij wersję w obu, nowe pliki do listy w sw.js). [NOTATKI.md](../NOTATKI.md).

## Następny krok
1. **Otworzyć v86 na telefonie: czy ekran startowy nie miga i się mieści**, przejść po Poznaniu i spisać 3 rzeczy, które wkurzają (zalega od 1.12).
2. Dostroić stawki zleceń i osiągnięć po graniu; nowe drogi w Poznaniu zmieniły czasy przejść.
3. Jeśli wróci temat przycisków: demo w `design/demo-buttony/warianty.png`.

## Decyzje
- 2026-12-02 — Nazwa „Uliczny Wojownik”, ekran startowy z bohaterem w golfie (auto), bez akapitu o cenach butelek (prośba Marcina). Adres i klucze zapisu bez zmian.
- 2026-12-02 — Poznań wg prawdziwej mapy (OSM): Piątkowo góra, Jeżyce lewo, Wilda dół, Rataje prawo (zastępuje układ z 30.11); Warta, Malta, Rusałka; bloki zamiast domków. Online v84; Kopiec naprzeciw Term.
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

- 2026-12-02 — Zlecenia: jeden silnik z rodzajami carry/fetch/find/bring, cel może być w innej dzielnicy; panel w menu pokazuje tylko zlecenia bieżącego świata (wsie/miasto albo Poznań).
- 2026-12-02 — Osiągnięcia dają sam prestiż, bez nagród (nie psują balansu); dane w jednym kluczu `menel_stats`, kasuje je tylko „Zacznij od zera”.
- 2026-12-02 — Menu ☰: jedna kolumna, wszystkie przyciski tej szerokości, „Wróć do gry” na górze; zlecenia, osiągnięcia, statystyki i autorzy grafik w oknie Progres (zakładki) (prośba Marcina).
- 2026-12-02 — Migotanie na telefonie: renderowanie w warstwach i lekki render podczas chodzenia; bez filtrów i ciężkich animacji w SVG planszy (telefon przerysowuje cały ekran).
- 2026-12-02 — Nowy styl przycisków (komiks, nieregularny kształt) odłożony na parking po 3 iteracjach demo.
- 2026-12-02 — Stroje są darmowe i tylko wizualne.
- 2026-12-02 — Asortyment zmienia tylko wygląd, pojemność i szybkość zostają (nie ruszamy balansu).
- 2026-12-02 — KuKirin za 7 stuknięć w wersję to ukryty easter egg, bez podpowiedzi w grze.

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
- Strażnik (2.12): znów cała sesja to dodatki (tła, 30 zleceń, osiągnięcia, menu, przyciski), a lista 3 uwag z grania nadal nie powstała; kolejne funkcje dopiero po niej.
- Strażnik (2.12, wieczór): kolejne trzy dodatki (stroje, asortyment, easter egg) przed listą 3 uwag z grania.
- Strażnik (2.12, noc): znów same dodatki wizualne (bloki, mapa, nazwa, ekran startowy) przed listą 3 uwag z grania.
