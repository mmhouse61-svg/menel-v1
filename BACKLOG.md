# Menel: Pobiedziska – backlog

Jedna lista pomysłów na rozwój. Stan na 30.11.2026.
Rozmiar: S = jedna krótka sesja, M = jedna sesja, L = kilka sesji.

## Teraz
- [ ] Pograć w v19 i spisać, co wkurza (30.11: po graniu „jest ok”).

## 1. Następne: powód, żeby wrócić jutro
- [x] Osiągnięcia i statystyki dni (M) — v73

## Nowe funkcje (dodane 30.11.2026)

### Doba i rower

### Pociąg i Poznań
- [x] PKP do Poznania, odblokowane po kupieniu wszystkich rzeczy ze sklepu w Pobiedziskach (M)
  - Plan 30.11 (etap 1 w v29, etap 2 w v30; zostały misje (etap 3)): przycisk „🚆 Poznań” pod „◀ Wsie” po kupieniu torby, worka i roweru z wózkiem; dworzec PKP, 40 min jazdy; bilet 50 zł albo gapa (30% złapania → Biskupice, mandat 100 zł; za mało = zabierają wszystko).
  - 5 plansz: środek Dworzec Główny, lewo Wilda, prawo Piątkowo, góra Jeżyce, dół Rataje; przejścia strzałkami. Etapy: 1) dojazd + Dworzec (sklep 24 h, powrót), 2) cztery dzielnice.
  - Na każdej z 5 planszy (też na Dworcu) Żabka: zwrot butelek, jedzenie i picie. Godziny 6–23, tylko Żabka w centrum (Dworzec Główny) całodobowa. Dodatkowe misje w Poznaniu jako etap 3.
- [x] Bilet za 50 zł albo jazda na gapę; po złapaniu wysiadasz w Biskupicach i płacisz 100 zł mandatu (S)
- [x] Poznań: znane wszystkim miejsca i sklep 24 h (L)
- [ ] Możliwość dojechania dalej, kolejny etap (L, kierunek do ustalenia)

## 2. Więcej życia w grze
- [x] Sezony z prawdziwej daty, np. latem więcej butelek nad jeziorami (M) – v26, tylko jeziora
- [x] Pogoda: deszcz i upał zmieniają ilość butelek i zużycie sił (M) – v27, losowana w grze
- [ ] Kalendarz wydarzeń: festyn na Rynku, weekend nad jeziorem (M)
- [ ] Konkurent, który czyści miejsca (M)
- [x] Postacie z prostymi zleceniami, np. Zbychu (L) – v28: 3 postacie, popup
- [ ] Zlecenia: łańcuchy misji, reputacja, zlecenia na wsiach (L)

## 3. Lokalny smaczek
- [x] Prawdziwy dzień i miesiąc w pasku
- [ ] Prawdziwe sklepy i ulice z Pobiedzisk (S, czeka na nazwy od Marcina)
- [x] Grafiki miejsc zamiast prostych pól (L)

## Parking (poza kierunkiem „prototyp dla siebie”)
- [ ] Nowy styl przycisków w całej grze (komiks, nieregularny kształt, ikona + pigułka). Demo i 3 warianty A/B/C: `design/demo-buttony/warianty.png`. Odłożone 2.12 (Marcin).
- [ ] Ranking online (wymaga serwera)
- [ ] Inne miasta (Poznań przeniesiony do „Nowe funkcje”)
- [ ] Natywna apka w sklepie

## Do sprawdzenia graniem
- [ ] Czy ceny celów (auto 600, kawalerka 2000 zł) nie są zbyt dużym grindem
- [ ] Czy siły w ogóle są wyzwaniem (bot nie mdleje, bo je bułki)
- [ ] Czy nowe ceny sprzętu czuć jako opłacalne
- [ ] Czy 75 min do Skansenu ma sens
- [ ] Dźwięki i wibracja na prawdziwym telefonie

## Zrobione
- [x] Kradzież roweru (przy przeszukiwaniu: 0,4%, po zmroku 2%)
- [x] Więcej zdarzeń na polach
- [x] Tryb „Bez końca” (doba 24 h), cele: buty, śpiwór, auto, kawalerka
- [x] Zapis gry
- [x] PWA i hosting na GitHub Pages
- [x] Sprzęt: torba, worek, wózek, rower, rower+wózek
- [x] Kitrunek na ławce
- [x] Sprzęt zostaje na kolejne dni
- [x] Gang kukuriniarzy
- [x] Złotniczki, Wronczyn, Stęszewko
- [x] Numer wersji w pasku
- [x] Jedzenie w food trucku Czapka
- [x] Kajaki Szuwarek i Czapka by Mcwik jako miejsca
- [x] Na rowerze sił starcza na dłuższe trasy
- [x] Przycisk „Zacznij od zera”
- [x] Plansza z polami zamiast mapy
- [x] Balans cen sprzętu (bot `narzedzia/bot.js`)
- [x] Dźwięki i wibracja
- [x] Samouczek w 3 dymkach
- [x] Czytelność na telefonie, opis nie zasłania planszy

## Misje poboczne — 10 propozycji (1.12.2026) — WDROŻONE w v71 (2.12)
Zasady jak obecne zlecenia (jedno naraz, popup, termin). Rodzaje: zanieś, znajdź, przynieś butelki. Nagrody do oceny w grze.
1. Kibic Huraganu (Sklep): szalik do OKiS przed meczem — 8 zł, +10 sił
2. Kościelny (św. Michał): znicze ze sklepu — 6 zł, +15 sił
3. Wędkarz (Dobre): znajdź spławik w Biezdruchowie — 10 zł
4. Kolejarz (Dworzec): plecak na Rynek — 12 zł
5. Przewodniczka (Skansen): 10 plastikowych — 8 zł, zupa +20 sił
6. Kajakarz (Szuwarek): znajdź wiosło w Dobrem — darmowy kajak, +50 sił
7. Kucharka (Maciejowa Chata): 12 szklanych — 15 zł, obiad +30 sił
8. Gospodarz (Wronczyn): części ze sklepu w Pobiedziskach — 18 zł
9. Karczmarz (Zajazd pod Świńskim Ryjem): pies Burek przy Pomniku — 10 zł, golonka +40 sił
10. Letniczka (Letnisko): list do Pana z działki (OKiS) — 7 zł, kawa +15 sił

## Tła Poznania — dzielnicami (od 1.12.2026)
Tylko ze zdjęć (Wikimedia z autorem w menu ☰). Styl jak istniejące public/img/*.jpg (1280×720, codex exec, wzór w design/styl3/tlo-*.png). Klucze dopisać do ART i do listy plików w sw.js. Żabki: jedna wspólna grafika. Najważniejszy motyw i szyldy w prawej części kadru (bohater zasłania lewą). Po każdej dzielnicy pokazać i czekać na „wrzuć”.
- [x] Dworzec i centrum (9): Poznań Główny [dworzecp]; Żabka na Dworcu [zabkap]; Stary Rynek [staryrynek]; Stary Browar [browar]; Zamek Cesarski [zamek]; Plac Wolności [wolnosci]; Okrąglak [okraglak]; Ostrów Tumski [tumski]; Park Cytadela [cytadela]
- [x] Wilda: Żabka (Wilda) [zabkaw]; Rynek Wildecki [wildarynek]; Park Jana Pawła II [wildapark]; Zakłady Cegielskiego [cegielski]; Łęgi Dębińskie [debina]; Stadion Szyca [szyca]; Wartostrada [wartostrada]; Giełda na Bema [bema]; Wiadukt na Hetmańskiej [hetmanska]
- [x] Piątkowo: Żabka (Piątkowo) [zabkapi]; Pętla PST [pst]; Blokowisko [bloki]; Wieża na Piątkowie [wieza]; Kampus Morasko [morasko]; Osiedle Batorego [batorego]; Osiedle Sobieskiego [sobieskiego]; Rezerwat Żurawiniec [zurawiniec]; Fort V [fort]
- [x] Jeżyce: Żabka (Jeżyce) [zabkaj]; Rynek Jeżycki [jezrynek]; Stare Zoo [zoo]; Jezioro Rusałka [rusalka]; Teatr Nowy [teatr]; Kino Rialto [rialto]; Ogród Botaniczny [botanik]; Stadion na Golęcinie [golecin]; Park Sołacki [solacz]
- [x] Rataje: Żabka (Rataje) [zabkara]; Jezioro Maltańskie [malta]; Posnania [posnania]; Termy Maltańskie [termy]; Politechnika (Piotrowo) [politechnika]; Nowe Zoo [nowezoo]; Kopiec Wolności [kopiec]; Rondo Rataje [rondorataje]; Park Rataje [parkrataje]

## Misje w Poznaniu — 20 propozycji (2.12.2026) — WDROŻONE w v72 (2.12)
Ten sam silnik co misje z v71 (rodzaje: carry, fetch, find, bring; jedno zlecenie naraz, raz dziennie na postać). Wiele celów leży w innej dzielnicy niż zleceniodawca. Klucze miejsc jak w „Tłach Poznania”.
**Centrum**
1. Taksówkarz (Dworzec): paczka do Posnanii (Rataje) — 15 zł
2. Kelner (Stary Rynek): 3 hot dogi z Żabki na Dworcu — 12 zł, +10 sił
3. Konserwator (Zamek): znajdź kluczyk w Cytadeli — 16 zł
4. Zakrystianin (Ostrów Tumski): znicze z Żabki na Dworcu — 10 zł, +15 sił
5. Ogrodnik (Cytadela): 12 szklanych — 16 zł, +20 sił
**Wilda**
6. Handlarz (Giełda na Bema): skrzynka na Rynek Jeżycki — 14 zł
7. Babcia (Rynek Wildecki): zakupy z Żabki (Wilda) do Parku JPII — 8 zł, +20 sił
8. Wędkarz (Łęgi Dębińskie): znajdź przynętę na Wartostradzie — 12 zł
9. Konserwator (Cegielski): kluczyk do Okrąglaka (centrum) — 15 zł
**Piątkowo**
10. Motorniczy (Pętla PST): bilet do Dworca Głównego — 14 zł
11. Student (Morasko): kawa z Żabki (Piątkowo) — 8 zł, +15 sił
12. Dozorca (Blokowisko): 15 plastikowych — 14 zł
13. Radiotechnik (Wieża): znajdź baterię w Forcie V — 16 zł
**Jeżyce**
14. Kasjer (Rialto): plakat do Term Maltańskich (Rataje) — 15 zł
15. Zoolog (Stare Zoo): karma z Żabki (Jeżyce) do Nowego Zoo (Rataje) — 15 zł, +10 sił
16. Ratownik (Rusałka): 12 szklanych — 14 zł
17. Kibic (Golęcin): flaga na Stadion Szyca (Wilda) — 12 zł
**Rataje**
18. Ratownik (Termy): 15 plastikowych — 15 zł, +20 sił
19. Student (Politechnika): projekt na Morasko (Piątkowo) — 14 zł
20. Narciarz (Kopiec Wolności): drożdżówka z Żabki (Rataje) — 8 zł, +15 sił
