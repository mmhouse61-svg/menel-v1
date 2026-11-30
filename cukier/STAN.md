# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-30 16:27

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach; tryby „Jeden dzień” (7:00–24:00) i „Bez końca” z celami. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online **v19** (GitHub Pages): https://mmhouse61-svg.github.io/menel-v1/, repo mmhouse61-svg/menel-v1 (publiczne). Push do `main` = wdrożenie (~30 s), po „wrzuć” od Marcina.
- Tryby: „Jeden dzień” (rekord) i „Bez końca” (cele: buty 40, śpiwór 100, auto 600, kawalerka 2000 zł; „Śpij do rana”). Zapis automatyczny, osobny dla trybu.
- ☰ w pasku: zapisz i wyjdź, dźwięk, pomoc, „Zacznij od zera”.
- v19: kradzież roweru (0,4% / po zmroku 2% na przeszukanie), 6 nowych zdarzeń na polach.
- Marcin grał 30.11: „jest ok” (nie wiadomo, ile dni ani czy w „Bez końca”). Ceny celów i częstość kradzieży na oko.
- Kod: `public/index.html` + `public/sw.js`. Przy zmianie gry podbij WERSJĘ w obu.
- Balans (bot, `node narzedzia/bot.js 600`): 30.11 na v17, 60 dni: bez sprzętu 63 zł, ze wszystkim 97 zł.
- Mechanika: [NOTATKI.md](../NOTATKI.md), pomysły: [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. Pograć w v19 na telefonie (2–3 dni „Bez końca”) i spisać 3 rzeczy, które wkurzają, w tym ceny auta i kawalerki.
2. Poprawki z grania.
3. Potem: pociąg do Poznania (M), następnie Poznań (L).

## Decyzje
- 2026-11-30 — W pasku tylko ☰; reset w menu, nie na ekranie startowym — robiło się za dużo opcji.
- 2026-11-30 — Z „Więcej życia” zrobione tylko kradzież roweru i zdarzenia; sezony, pogoda, wydarzenia, konkurent, zlecenia czekają na wnioski z grania.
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
- 2026-11-30 — Sprzęt zapisany na stałe; „Zacznij od zera” (dwa stuknięcia) kasuje sprzęt, kitrunek i rekord (od v17 też zapisy).
- 2026-11-30 — Rower: siły ×0,3, czas ×0,5 — dłuższe trasy.
- 2026-11-30 — Wsie wg OpenStreetMap, 6 kolumn na północnym zachodzie planszy; ilość butelek dobrana na oko.

## Parking pomysłów
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).

## Blokery / pytania do użytkownika
- Strażnik: w jednej sesji wyszły v17–v19, a „Bez końca” nie ma opisanych wniosków z grania; przed pociągiem i Poznaniem pograć i spisać uwagi.
- Pociąg „po kupieniu wszystkich rzeczy ze sklepu”: dalsza podróż za Poznań jeszcze bez ustalonego kierunku.
