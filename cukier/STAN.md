# Stan projektu: Menel: Pobiedziska
Zaktualizowano: 2026-11-26 16:03

## Kierunek
Przeglądarkowa gra na telefon (poziomo) o zbieraniu butelek z kaucją w Pobiedziskach, jeden dzień 7:00–24:00. Prototyp dla siebie, hostowany jak gry Łucji i Róży. Bez planu biznesowego, cel: grywalna, zbalansowana wersja.

## Gdzie jesteśmy
- Online v9 (GitHub Pages): https://mmhouse61-svg.github.io/menel-v1/, repo mmhouse61-svg/menel-v1 (publiczne). Push do `main` = wdrożenie (~30 s), po „wrzuć” od Marcina.
- Kod: jeden `public/index.html`, PWA (`public/sw.js` WERSJA menel-v9). Przy każdej zmianie gry podbij WERSJĘ.
- Plansza 18×8, 12 miejsc, sprzęt, kitrunek, dźwięki i wibracja, samouczek, prawdziwa data w pasku.
- Balans: `node narzedzia/bot.js 600`; bez sprzętu ok. 70 zł, ze sprzętem 80–89 zł. Bot nie mdleje.
- Marcin gra na iPhonie w poziomie; planszę sprawdzał (poprawka paska w v7), całego dnia jeszcze nie.
- Mechanika: [NOTATKI.md](../NOTATKI.md), pomysły: [BACKLOG.md](../BACKLOG.md).

## Następny krok
1. Zagrać cały dzień na telefonie i spisać 3 rzeczy, które wkurzają (siły, tempo, czytelność, dźwięk).
2. Poprawki z tych uwag.
3. Potem z backlogu: sprzęt zostaje na kolejne dni i cel 30-dniowy.

## Decyzje
- 2026-11-24 — Hosting GitHub Pages, nie Cloudflare — jak gry dziewczynek, zero konfiguracji; wrangler.jsonc zostaje nieużywany.
- 2026-11-24 — PWA wzorowane na grze Róży (sw: najpierw sieć) — sprawdzony wzór.
- 2026-11-24 — Mapa zastąpiona planszą z polami — prośba użytkownika: nie wszystko przez centrum, widać koszt sił.
- 2026-11-24 — Sprzęt skaluje czas i siły razem; rower+wózek z dopłatą różnicy.
- 2026-11-24 — Kitrunek tylko na ławce, 40 szt., 15% ryzyka — przenosi butelki na następny dzień.
- 2026-11-24 — Czas płynie co 5 min (było 10) — plansza ma krótkie kroki.

- 2026-11-26 — Kolejność rozwoju: dopieścić (A), potem powód żeby wrócić; „więcej życia” dopiero po graniu.
- 2026-11-26 — Ceny sprzętu: torba 3, worek 6, wózek 8, rower 12, rower+wózek 18 zł — wg bota.
- 2026-11-26 — Mówimy „przykitraj”, nie „przykituj”.

## Parking pomysłów
Wszystkie pomysły są w [BACKLOG.md](../BACKLOG.md).

## Blokery / pytania do użytkownika
- Strażnik: kierunek się trzyma, drobne poprawki szły z oglądania gry, ale cały dzień nadal nie został zagrany; z większymi funkcjami czekać na to.
- Brak nazw prawdziwych sklepów z Pobiedzisk (czeka na Marcina).
