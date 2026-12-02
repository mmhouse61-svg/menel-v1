## 2026-11-24 23:56 — Menel: hosting, PWA, sprzęt, kitrunek, plansza
- Zrobione: wdrożenie na GitHub Pages (Actions, osobne joby build/deploy po 2 nieudanych runach); PWA jak u Róży (manifest, sw, ikony generowane skryptem); układ na komputer; sprzęt (torba, worek, wózek, rower, rower+wózek); kitrunek na ławce między dniami; plansza 18×8 zamiast mapy (koszt sił na polach, podgląd trasy, strzałki); czas co 5 min.
- Zmienione pliki: public/index.html, sw.js (v5), manifest.json, ikony, .github/workflows/pages.yml, NOTATKI.md, .gitignore, cukier/.
- Decyzje: GitHub Pages zamiast Cloudflare (jak gry Łucji i Róży, push = wdrożenie); kitrunek 40 szt. i 15% ryzyka; rower/wózek skalują czas i siły razem.
- Niedokończone / ryzyka: nic nie testowane na prawdziwym telefonie; balans (koszt pól, ceny sprzętu, 75 min do Skansenu) nie sprawdzony graniem; sprzęt znika po dniu (tylko kitrunek się przenosi).
- Następny krok: zagrać partię na telefonie i spisać uwagi, potem poprawki balansu.

## 2026-11-26 16:03 — Menel: pakiet A, poprawki z telefonu, backlog
- Zrobione: pakiet A (balans cen botem, dźwięki i wibracja, samouczek, większe napisy); pasek planszy nie zasłania pól; prawdziwa data w HUD; „Przykitraj butelki”; BACKLOG.md. Opublikowane jako v9.
- Zmienione pliki: public/index.html, public/sw.js, narzedzia/bot.js, BACKLOG.md, NOTATKI.md, cukier/.
- Decyzje: tańszy sprzęt, bo poza torbami się nie opłacał; jedna lista pomysłów w BACKLOG.md.
- Niedokończone / ryzyka: cały dzień nie zagrany na telefonie; dźwięki, siły i nowe ceny niesprawdzone graniem.
- Następny krok: zagrać dzień na telefonie i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 16:11 — Menel: sprzęt na stałe, nowe miejsca, food truck (v10–v16)
- Zrobione: nowe funkcje w backlogu; sprzęt zostaje; „Zacznij od zera”; gang kukuriniarzy; rower mniej męczy; plansza 24×8 ze Złotniczkami, Wronczynem, Stęszewkiem; Kajaki Szuwarek; Czapka (food truck z jedzeniem); numer wersji w pasku. Online v15.
- Zmienione pliki: public/index.html, public/sw.js, BACKLOG.md, NOTATKI.md, cukier/.
- Decyzje: położenie wsi z OpenStreetMap; ilość butelek, ceny i siły jedzenia dobrane bez grania.
- Niedokończone / ryzyka: v16 nieopublikowana; cały dzień nie zagrany; sprawdzone testami w Node i zrzutami, nie na iPhonie; balans po Kajakach, Czapce i jedzeniu niemierzony.
- Następny krok: zagrać dzień na telefonie i spisać 3 rzeczy; „wrzuć” dla v16.

## 2026-11-30 16:27 — Menel: Bez końca, zapis, menu ☰, kradzież roweru (v17–v19)
- Zrobione: tryb „Bez końca” z celami i zapisem; ☰ z menu i resetem; kradzież roweru; 6 zdarzeń na polach. Online v19.
- Zmienione pliki: public/index.html, public/sw.js, NOTATKI.md, BACKLOG.md, cukier/.
- Decyzje: gra dłuższa niż doba (prośba Marcina); jeden ☰ w pasku, bo za dużo opcji; reszta „Więcej życia” po graniu.
- Niedokończone / ryzyka: ceny celów i częstość kradzieży na oko; sprawdzone testami w Node i zrzutami, nie na iPhonie przez Claude; Marcin: „grałem, jest ok”, bez szczegółów.
- Następny krok: pograć 2–3 dni w „Bez końca” i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 17:03 — Menel: dźwięki, balans, ekran wsi, nowe miejsca (v20–v24)
- Zrobione: 16 dźwięków z ElevenLabs (ok. 270 kredytów); pionek 2× wolniej; droższy sprzęt; omdlenie 3 h; osobny ekran wsi ze strzałką; Maciejowa Chata, kościół i sklep we Wronczynie, Eco Plaża, Zajazd pod Świńskim Ryjem. Online v24.
- Zmienione pliki: public/index.html, public/sw.js, public/sfx/, narzedzia/bot.js, NOTATKI.md, cukier/.
- Decyzje: nagrane dźwięki zamiast syntezatora; wsie na własnym ekranie (prośba Marcina); ceny torby ×2, wózek ×4, rower ×5.
- Niedokończone / ryzyka: dźwięków i nowych ekranów Claude nie testował na telefonie; bot chodzi tylko po mieście; w „Jednym dniu” rower praktycznie nieosiągalny; dania, siły i modlitwa dobrane na oko.
- Następny krok: pograć w v24 w „Bez końca” i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 17:22 — Menel: godziny sklepu, mapa miasta, sezony (v25–v26)
- Zrobione: sklep we Wronczynie pon.–sob. 7–22, niedz. 8–20 i dzień tygodnia w grze; miasto przerysowane wg mapy Google; sezony nad jeziorami. Online v26.
- Zmienione pliki: public/index.html, public/sw.js, NOTATKI.md, BACKLOG.md, cukier/.
- Decyzje: sezony wyjęte z „czekamy na granie” (prośba Marcina), tylko jeziora: VI–VIII ×1,5, XI–III ×0,5; prawdziwej pogody na razie nie dodajemy.
- Niedokończone / ryzyka: nic z v25–v26 nietestowane na telefonie przez Claude; zimą bot zarabia ok. 10% mniej (z wózkiem ok. 18%); wsie niezmierzone; kościół Ducha na mapie na oko.
- Następny krok: pograć w v26 w „Bez końca” i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 18:21 — Menel: pogoda, zlecenia, Poznań (v27–v30)
- Zrobione: pogoda (v27); 3 zlecenia z popupem (v28); pociąg i Dworzec z Żabką 24 h (v29); 4 dzielnice, na każdej z 5 plansz Poznania 8 miejsc i Żabka (v30). Wszystko online.
- Zmienione pliki: public/index.html, public/sw.js, NOTATKI.md, BACKLOG.md, cukier/.
- Decyzje: układ dzielnic wg Marcina (nie wg prawdziwej mapy); Żabki 6–23, tylko w centrum 24 h; gapa 30%, mandat 100 zł.
- Niedokończone / ryzyka: misje w Poznaniu (etap 3); nic nietestowane na telefonie przez Claude; ceny, butelki i układ ulic na oko; część opisów miejsc ogólna.
- Następny krok: pograć w v30 (zlecenia i wyjazd do Poznania) i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 21:01 — Menel: styl komiksowy i grafiki miejsc (v31–v33)
- Zrobione: styl 1 (v31), potem styl 3 z tłami z Codexa i bohaterem (v32); 13 teł, bez plakietki, rekord tylko w trybie dziennym (v33). Wszystko online.
- Zmienione pliki: public/index.html, public/sw.js, public/img/, public/fonts/, NOTATKI.md, BACKLOG.md, cukier/; design/ lokalnie.
- Decyzje: styl 3 zamiast 1; tła ze zdjęć (Twoje, Wikimedia, podglądy Google); układ bez zmian.
- Niedokończone / ryzyka: 9 miejsc Pobiedzisk i Poznań bez teł; bohater tylko z reklamówką; prawa do wzorów z Google; tła zawsze o zachodzie, bez nocy i deszczu.
- Następny krok: pograć w v33 na telefonie i spisać 3 uwagi.

## 2026-11-30 22:11 — Menel: reszta teł, bohater ze sprzętem, ikony (v34–v39)
- Zrobione: tła wszystkich miejsc Pobiedzisk i okolic, sklep we Wronczynie, Zajazd, pola po drodze (miasto i wieś); bohater ze sprzętem; 5 kajaków i napis „Wronczyn”; 32 ikony w prawym panelu. Wszystko online (v39).
- Zmienione pliki: public/index.html, public/sw.js, public/img/ (w tym img/i/), NOTATKI.md, cukier/; design/ lokalnie.
- Decyzje: Zajazd to prawdziwe miejsce (zdjęcie Marcina); baner sklepu we Wronczynie z reklamą Maciejowej Chaty, bez numeru telefonu.
- Niedokończone / ryzyka: Poznań bez teł; bohater tylko stoi/szuka; ikony nie w górnym pasku, planszy i okienkach; po publikacji telefon potrafi chwilę pokazywać starą wersję.
- Następny krok: pograć w v39 na telefonie i spisać 3 rzeczy, które wkurzają.

## 2026-11-30 23:51 — Menel: układ ekranu jak wariant 1, deszcz, muzyka, kajak, hulajnoga (v40–v49)
- Zrobione: panel w 1 kolumnie, Titan One, dolny pasek, ikony górne, pełny ekran na PC, telefon do krawędzi, wersja w menu, świeże pliki w SW, kajak, animowany deszcz z dźwiękiem, muzyka, cel KuKirin, bohater z Golfem i na hulajnodze. Online v49.
- Zmienione pliki: public/index.html, public/sw.js, public/img/, public/fonts/, public/sfx/, NOTATKI.md, cukier/; design/ lokalnie.
- Decyzje: Titan One (Lilita bez polskich znaków); kajak cały rok 9–19 (sezon odrzucony); nowy wygląd planszy na parking.
- Niedokończone / ryzyka: na prawdziwym telefonie nietestowane przez Claude; nagrania deszczu i muzyki niesłyszane przez Claude; dziennik na obrazie zasłania koła pojazdów; ElevenLabs ok. 917 kredytów.
- Następny krok: pograć w v49 i spisać 3 rzeczy, które wkurzają.

## 2026-12-01 00:19 — Menel: nowa mapa i pogoda (v50)
- Zrobione: 5 propozycji planszy, 2 dema, ciągła mapa z asfaltem, nowe drzewa i domki, chmury, obracanie bohatera, więcej ulic, rozsunięte miejsca, deszcz w oknach czasowych. Online v50.
- Zmienione pliki: public/index.html, public/sw.js, public/img/t/, NOTATKI.md, cukier/; design/ lokalnie.
- Decyzje: asfalt zamiast bruku; kafle odrzucone na rzecz ciągłej mapy.
- Niedokończone / ryzyka: balans po zmianie tras nieograny; pogoda nieoglądana na telefonie; 4 dzielnice Poznania nieobejrzane; drobna kratka z ulic.
- Następny krok: pograć w v50 i spisać 3 rzeczy, które wkurzają.

## 2026-12-01 10:57 — Menel: rowery bohatera (v51) i demo nocy
- Zrobione: 4 obrazki z rowerem przerobione przez codex (krótsze ramy, poprawki koła i wózka); v51 online. Demo nocy (sceny i mapa).
- Zmienione pliki: public/img/bohater-*rower*.webp, public/index.html, public/sw.js, NOTATKI.md, cukier/; design/ (rower2, demo-noc) lokalnie.
- Decyzje: noc na parking.
- Niedokończone / ryzyka: rower w „szuka, rower+wózek” nadal długawy; commit stanu lokalny, bez push.
- Następny krok: pograć w v51 i spisać 3 rzeczy, które wkurzają.

## 2026-12-01 18:57 — Menel: dodatki v52–v60 i plan teł Poznania
- Zrobione: chmury i woda, graffiti Huraganu, noc, pojemności, animacje, nowy popup i panel zleceń, modlitwa z chórem, godziny 12–20, naprawa pociągu. Online v60.
- Zmienione pliki: public/ (index.html, sw.js, img/sklep.jpg, sfx/qstart, qdone, angel), BACKLOG.md, NOTATKI.md, cukier/; design/ lokalnie.
- Decyzje: noc jako nakładka od 18; popup w wariancie 3; tła Poznania dzielnicami od centrum (prośba Marcina).
- Niedokończone / ryzyka: nic nieograne na telefonie przez Claude; balans po większych pojemnościach nieznany; tła Poznania niezaczęte.
- Następny krok: tła „Dworzec i centrum” (lista w BACKLOG.md).

## 2026-12-02 14:15 — Tła Poznania, zlecenia, osiągnięcia, menu, migotanie (v61–v79)
- Zrobione: 45 teł Poznania (v61–v66); koniec migania na telefonie (v67–v70); 10 misji wiejskich + 20 poznańskich, silnik carry/fetch/find/bring (v71–v72); osiągnięcia i statystyki, menu w jednej kolumnie, okno Progres z 4 zakładkami (v73–v78); dziennik 10 wpisów (v79). Demo stylu przycisków (3 warianty) odłożone na parking.
- Zmienione pliki: public/index.html, public/sw.js, public/img/ (+45 teł), BACKLOG.md, NOTATKI.md, cukier/; design/poznan, design/osiagniecia, design/demo-buttony lokalnie.
- Decyzje: osiągnięcia bez nagród; menu w jednej kolumnie ze zlecenia/osiągnięcia/statystyki/grafiki w oknie Progres; render w warstwach (bez ciężkich filtrów); styl przycisków na parking.
- Niedokończone / ryzyka: nic nieograne przez Claude na prawdziwym telefonie poza potwierdzeniem Marcina o migotaniu; balans nagród zleceń nieznany; „Weteran” i „Własny kąt” niesprawdzone w grze; lista 3 uwag z grania nadal nie powstała.
- Następny krok: pograć w v79 w Poznaniu i spisać 3 rzeczy, które wkurzają.

## 2026-12-02 14:18 — domknięcie sesji
- Zrobione: wypchnięto na GitHub commity z notatkami (parking przycisków, stan po v79); HEAD = origin/main.
- Niedokończone / ryzyka: `design/` tylko lokalnie (508 MB), bez kopii.
- Następny krok: pograć w v79 na telefonie i spisać 3 rzeczy, które wkurzają.

## 2026-12-02 19:07 — Stroje, asortyment i easter egg (v80–v82)
- Zrobione: strój Mikołaja (16 grafik, Codex) i zakładka Stroje; Asortyment po demie; ukryty KuKirin. Online v82, Marcin potwierdził, że działa.
- Zmienione pliki: public/index.html, public/sw.js, public/img/mikolaj-*, NOTATKI.md, cukier/; design/mikolaj, design/demo-asortyment lokalnie.
- Decyzje: stroje i asortyment tylko wygląd; KuKirin jako easter egg.
- Niedokończone / ryzyka: auto/hulajnoga w Asortymencie nietestowane; 6 zakładek w Progres może się łamać; design/ bez kopii.
- Następny krok: pograć w v82 i spisać 3 rzeczy, które wkurzają.

## 2026-12-02 23:20 — Poznań wg mapy, Uliczny Wojownik (v83–v86)
- Zrobione: bloki w Poznaniu; układ wg OSM z Wartą, Maltą, Rusałką i mostami; Kopiec naprzeciw Term; nowa nazwa i animowany ekran startowy z golfem; poprawka ramki przewijania i ikon. Online v86.
- Zmienione pliki: public/index.html, public/sw.js, public/manifest.json, cukier/; design/mapa, design/demo-start lokalnie.
- Decyzje: dzielnice jak na prawdziwej mapie (prośba o realizm); nazwa „Uliczny Wojownik” (prośba Marcina).
- Niedokończone / ryzyka: nic nieograne na telefonie; kilka współrzędnych z pamięci, nie z OSM; podgląd mapy nieaktualny dla Kopca; Warta nieciągła między planszami.
- Następny krok: sprawdzić start v86 na telefonie i spisać 3 rzeczy, które wkurzają.
