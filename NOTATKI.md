# Menel: Pobiedziska – notatki z projektu

Stan na 26.11.2026.

## Linki
- Repo: https://github.com/mmhouse61-svg/menel-v1 (publiczne)
- Prywatny podgląd (artefakt Claude): https://claude.ai/artifact/ASws1XGExkBbT2i19uRbNs
- Hosting: GitHub Pages (workflow `.github/workflows/pages.yml` publikuje `public/`): https://mmhouse61-svg.github.io/menel-v1/
- Cloudflare: odrzucone 24.11 (`wrangler.jsonc` zostaje w repo, nieużywany).
- PWA: `public/manifest.json`, `sw.js` (przy każdej zmianie gry podbij `WERSJA`, teraz v19; ten sam numer w `index.html`, widoczny w pasku), ikony.

## Tryb „Bez końca” i zapis (30.11, v17)
- Menu (☰ w pasku: zapisz i wyjdź, dźwięk, pomoc, zacznij od zera; ze startowego wybór): „Jeden dzień” (jak dotąd, do północy, rekord) albo „Bez końca”.
- Bez końca: czas płynie dniami, kasa się zbiera, na ławce od 20:00 do 5:00 „Śpij do rana” (7:00). O północy 15% ryzyka kitrunku.
- Cele (tylko Bez końca): ciepłe buty 40 zł (droga −15% sił), śpiwór 100 zł (sen i drzemka +), auto 600 zł (+40 miejsca, czas ×0,35, siły ×0,15), kawalerka 2000 zł (pełne siły po śnie). Ceny na oko, niesprawdzone graniem.
- Zapis automatyczny po każdej akcji, osobny dla każdego trybu (`menel_save_day`, `menel_save_inf`). Sprzęt i kitrunek wspólne dla trybów.

## Zmiany 26.11 (SW v6)
- Balans cen (zastępuje liczby niżej): torba 6 zł, worek 12 zł, wózek 32 zł (czas ×1,15), rower 60 zł, rower+wózek 90 zł (+35, czas ×0,5).
- Progi oceny dnia: 95 zł świetny, 60 zł przeżyłeś.
- Dźwięki syntezowane + wibracja (przycisk 🔊), samouczek 3 dymki (przycisk ?), większe napisy.
- Bot do balansu: `node narzedzia/bot.js 600`. Średnio: bez sprzętu 70 zł, z różnym sprzętem 80–89 zł.

## Mechanika (stan 24.11, SW v5)
- Plansza 18×8 pól zamiast mapy: ulica 5 min/⚡0,5, trawnik 10/1, zarośla 15/1,5; woda i budynki nieprzechodnie. Podgląd trasy i kosztu, drugie stuknięcie = idź, strzałki/WASD.
- Sprzęt w sklepie: mocna torba 6 zł (+10), duży worek 12 zł (+15), wózek 32 zł (+30, czas ×1,15), rower 60 zł (+5, czas ×0,5, siły ×0,3), rower+wózek 90 zł (+35, czas ×0,5, siły ×0,3; dopłata różnicy). Zostaje na kolejne dni (localStorage `menel_gear`). „Zacznij od zera” kasuje sprzęt, kitrunek i rekord.
- Food truck Czapka: corndog 4 zł (+40 sił), burger z szarpaną wieprzowiną 7 zł (+70 sił).
- Maciejowa Chata (Złotniczki): rosół 10 zł (+60 sił), schabowy z ziemniaczkami 25 zł (+100 sił).
- Kitrunek na ławce: schowek na 40 butelek, przechodzi na kolejny dzień (localStorage `menel_kit`), 15% szans, że w nocy ktoś zabierze połowę.
- Układ responsywny na komputer; „obróć telefon” tylko na telefonie.

## Mechanika (v1, pierwotna)
- Start 7:00 na ławce, koniec 24:00.
- Plastik 0,50 zł, szkło po piwie 1,00 zł. Reklamówka 15 szt. (mocna torba +10 za 4 zł).
- Przejście 10–60 min (mapa schematyczna), przeszukanie 20 min, oddanie butelek w sklepie (czynny 6–22).
- Siły spadają z czasem; 0 = omdlenie (−3 h, kradną połowę butelek, w 50% także połowę gotówki). Bułka 2 zł, piwo 4 zł, drzemka 60 min.
- Pule butelek odnawiają się z czasem, każde miejsce ma swoje godziny szczytu. Zdarzenia losowe (straż miejska, pies, Zbychu z Letniska).
- Butelki w torbie o północy przepadają. Rekord w localStorage.

## Lokacje
Prawdziwe (źródła: Wikipedia EN „Pobiedziska”, poznan.pl – Skansen Miniatur, komoot – jeziora):
Rynek (fontanna Lecha, Czecha i Rusa, pomnik Powstania Wlkp.), kościół św. Michała Archanioła, kościół Ducha Świętego,
pomnik Kazimierza Odnowiciela, dworzec PKP Pobiedziska, przystanek Pobiedziska Letnisko, Ośrodek Kultury i Sportu (ul. Kostrzyńska 21),
Jezioro Dobre (łowisko karpiowe), Jezioro Biezdruchowo (plaża, kajaki, wakeboard), Skansen Miniatur (ok. 5 km, 8:00–20:00).

Wymyślone: „Ławka pod blokiem” (start), „Sklep z punktem zwrotu” (godziny 6–22 zgadywane).

## Otwarte pytania
- Prawdziwe sklepy z Pobiedzisk (nazwy, ulice) – czeka na Marcina.
- Balans: bot w `narzedzia/bot.js`. Bot nie mdleje (je bułki), więc siły sprawdzić graniem.
- Docelowo PWA / natywna apka.

## Pliki
- `public/index.html` – cała gra (jeden plik)
- `wrangler.jsonc` – konfiguracja Cloudflare (statyczne assets)
- Dźwięki: nagrania z ElevenLabs (model eleven_text_to_sound_v2) w public/sfx, mapowanie FILES/ALIAS/VOL w index.html; syntezator SFX to zapas. Nowy plik dopisz też w sw.js.
- Dwa ekrany (v23): Pobiedziska i wsie (Złotniczki, Wronczyn, Stęszewko), po 18×8. Strzałka z boku: przejście 60 min pieszo / 30 rowerem / 10 autem, siły 6 (× sprzęt); ze wsi najpierw dojście do Złotniczek. Zastępuje planszę 24×8. Bot chodzi tylko po mieście.
- v24: Czapka obok Szuwarka. Wronczyn: Kościół (modlitwa +25 sił, 15 min, raz dziennie) i sklep (zwrot butelek, bułka, piwo; bez sprzętu). Eco Plaża w Stęszewku. Zajazd pod Świńskim Ryjem: żurek 8 zł (+45), golonka 20 zł (+90), piwo 4 zł.
- v25: sklep we Wronczynie wg Google: pon.–sob. 7–22, niedz. 8–20 (zakupy i zwrot). Dzień 1 = dzisiejszy dzień tygodnia; w „Bez końca” dzień tygodnia widać w pasku.
- v25: miasto przerysowane wg mapy Google: Letnisko i Skansen na zachodzie, Biezdruchowo na północy, Dobre na południowym wschodzie.
- v26: sezony z prawdziwej daty, tylko jeziora (Dobre, Biezdruchowo, Złotniczki, Szuwarek, Eco): VI–VIII ×1,5, XI–III ×0,5, reszta ×1.
- v27: pogoda losowana na dzień gry: deszcz 25% (butelki ×0,6, siły ×1,25), upał 20% tylko V–IX (butelki ×1,4, siły ×1,35). Liczby na oko.
- v28: zlecenia (popup): Zbychu na Letnisku (8 szklanych → 11 zł), starsza pani na Rynku (zakupy ze sklepu w 4 h → 5 zł, +30 sił), Pan z działki przy OKiS (klucz znad Biezdruchowa → 10 zł). Naraz jedno, postać raz dziennie. Kwoty na oko.
- v29: Poznań etap 1 (ekran 2, kolumny 36-53): Dworzec, Żabka 24 h i 4 miejsca w centrum (v30). Odblokowanie: torba, worek, rower z wózkiem. Bilet 50 zł, gapa 30% złapania (mandat 100 zł, koniec w Pobiedziskach), 40 min jazdy.
- v30: dzielnice (ekrany 3-6): Wilda, Piątkowo, Jeżyce, Rataje, po 8 miejsc i Żabka (na Dworcu też 8 i Żabka) 6–23; przejście strzałką 30 min pieszo / 15 rower. Układ ulic i liczby butelek na oko.

- v31 (30.11): styl 1 (niebiesko-żółty, wzór design/propozycje/wariant-1.png), czcionka Baloo 2 w public/fonts (OFL), pasek przy „Cele”. Tła i postać: osobny krok.
- v32 (30.11): styl 3 (komiks), tła i bohater w public/img (źródła w design/styl3, generował Codex); autorzy zdjęć w menu.
- v33 (30.11): bez plakietki miejsca, rekord tylko w „Jednym dniu”; tła: skansen, Biezdruchowo, Kazimierz, Maciejowa, Letnisko (wzór: podglądy z Google Grafiki w design/zdjecia/web).
- v34 (30.11): 9 teł (Duch, OKiS, Dobre, Złotniczki, Wronczyn, kościół we Wronczynie, Eco Plaża, Stęszewko, Zajazd). Zajazd jest prawdziwy (zdjęcie Marcina). Bez tła w Pobiedziskach i okolicy został sklep we Wronczynie (brak zdjęcia).
- v35 (30.11): bohater ze sprzętem (torba, worek, wózek, rower, rower+wózek; stoi i szuka), 5 kajaków na Szuwarku, napis „Wronczyn” na tablicy.
- v36 (30.11): tło sklepu we Wronczynie z pełnym banerem (bez numeru telefonu), ze zrzutów Street View od Marcina. Pobiedziska i okolice mają komplet teł.
- v37 (30.11): tła pól po drodze: trawnik i zarośla; na ekranie wsi ulica to szosa wśród pól i lasu.
- v38 (30.11): wiejskie wersje trawnika i zarośli (ekran wsi), bez zabudowań.
- v39 (30.11): rysowane ikony (public/img/i, 32 szt.) zamiast emotek w prawym panelu; mapowanie w ICONS.
- v40 (30.11): prawy panel w jednej kolumnie i węższy (29%), Lilita One w przyciskach i nazwie miejsca, godzina bez ułamków.
- v41 (30.11): Titan One zamiast Lilita One (Lilita nie miała Ą, Ę, Ś, Ź i in.).
- v42 (30.11): dolny pasek jak w wariancie 1 (pod obrazem); większy układ na komputerze.
- v43 (30.11): na komputerze przycisk pełnego ekranu i skalowanie do okna.
- v44 (30.11): rysowane ikony kalendarza, pogody (słońce, deszcz, upał) i monet w górnym pasku.
- v45 (30.11): na telefonie tła do krawędzi ekranu, treść odsunięta od wcięcia i paska gestów.
- v46 (30.11): numer wersji i tryb (∞) przeniesione z górnego paska do menu ☰.
- v47 (30.11): service worker pobiera świeże pliki (omija 10-minutową kopię GitHub Pages).
- v48 (30.11): kajak w Szuwarku (20 zł, +50 sił, 9–19), animowany deszcz, dźwięk deszczu i muzyka w tle (ElevenLabs), przycisk „Muzyka” w menu.
- v49 (30.11): cel „Hulajnoga KuKirin” (1000 zł), bohater na hulajnodze i z Golfem 1.

- v50 (1.12): plansza jako ciągła mapa (asfalt, medaliony miejsc, obrazki drzew i domków w public/img/t/, chmury, bohater obraca się przy ruchu w lewo); w mieście więcej ulic i miejsca rozsunięte. Pogoda: słońce/upał na dzień + okna deszczu (35% bez, 25% 30 min, 15% 3 h, 25% dwa razy 10–20 min). Zastępuje deszcz całodzienny z v27 i planszę z kafli.
- v51 (1.12): nowe obrazki bohatera z rowerem i rower+wózek (krótsze ramy, wózek 2-kołowy); oryginały w design/styl3/rower2/.
- v52 (1.12): 6 chmur w różnym tempie, animowane fale na wodzie planszy.
- v53 (1.12): graffiti „Huragan Pobiedziska” na ścianie sklepu (img/sklep.jpg; źródło design/styl3/tlo-sklep-huragan2.png).
- v54 (1.12): noc według godziny w grze (zmierzch 18–19, noc 19–5, świt 5–7): nakładka z księżycem i gwiazdami na ekranach miejsc z tłem, na planszy lżejsze przyciemnienie i światła przy otwartych miejscach.
- v55 (1.12): poprawka świtu i zmierzchu (opacity na warstwach zamiast na #night, bez mlecznej mgły).
- v56 (1.12): miejsca: rower +30 (było +5), rower+wózek +60 (+35), auto +100 (+40).
- v57 (1.12): bohater oddycha/kiwa się, pionek podskakuje; popup zlecenia jako pas z medalionem miejsca z animacją; muzyczki sfx/qstart.mp3 i qdone.mp3 (ElevenLabs).
- v58 (1.12): panel zleceń w menu ☰ (aktywne albo do wzięcia); przypomnienie pokazuje nagrodę i termin.
- v59 (1.12): modlitwa w 3 kościołach z popupem „Łaska spłynęła!” i sfx/angel.mp3; Szuwarek, kajak i Czapka 12–20.
- v60 (1.12): naprawiony pociąg (od v57 popup się nie otwierał); przy brakach popup z listą wymagań.
- v61 (1.12): tła Poznania „Dworzec i centrum” (8 miejsc + wspólna Żabka dla 5), autorzy w menu; źródła w design/poznan.
- v62 (1.12): Żabka w Poznaniu to parter kamienicy Leitgebera, szyld po prawej (bohater stoi z lewej i nie zasłania).
- v63 (1.12): tła Wildy (7), autorzy w menu; Giełda na Bema czeka na zdjęcie.
- v64 (1.12): tła Piątkowa (8), autorzy w menu; zostały Jeżyce i Rataje.
- v65 (1.12): tła Jeżyc i Ratajów (16); w Poznaniu bez tła została Giełda na Bema (brak zdjęcia).
- v66 (1.12): tło Giełdy na Bema (zdjęcie od Marcina). Wszystkie 45 teł Poznania gotowe.
- v67 (1.12): koniec migania przy chodzeniu: plansza przerysowuje tylko warstwę dynamiczną (teren/chmury raz na ekran), panele boczne tylko gdy zmieni się treść (setH).
- v68 (2.12): migotanie na telefonie (desktop ok): plansza w osobnych warstwach (teren, trasa, ikony miejsc, pionek, noc/chmury), przy kroku zapisuje się tylko zmieniona warstwa; animacje fal i chmur wstrzymane na czas chodzenia.
- v69-v70 (2.12): realna przyczyna migania: po v68 test #bdy nie pasował do nowych warstw, więc plansza przebudowywała się całkiem co krok (naprawione w v69). v70: podczas chodzenia z otwartą planszą odświeżany tylko HUD i pionek (flaga LITE), scena i panel raz na końcu.
- v71 (2.12): 10 misji pobocznych z backlogu (kibic, kościelny, wędkarz, kolejarz, przewodniczka, kajakarz, kucharka, gospodarz, karczmarz, letniczka). Silnik zleceń uogólniony: kind carry/fetch/find/bring, cel w innym miejscu (to). Propozycje 20 misji Poznania w BACKLOG.md.
- v72 (2.12): 20 zleceń w Poznaniu (część między dzielnicami); panel zleceń w menu pokazuje tylko zlecenia z bieżącego świata (wsie/miasto albo Poznań).
- v73 (2.12): osiągnięcia (20) i statystyki w menu ☰ (zakładki), toast „NOWE OSIĄGNIĘCIE”, dopisek w ekranie końca dnia; dane w localStorage menel_stats (kasuje je tylko „Zacznij od zera”). Projekt: design/osiagniecia.
- v74-v75 (2.12): menu ☰ w jednej kolumnie, jedna szerokość, „Wróć do gry” na samej górze; zlecenia schowane: przycisk w menu otwiera okno Progres z zakładkami Osiągnięcia / Statystyki / Zlecenia.
- v76 (2.12): informacje o grafikach i autorach zdjęć przeniesione z menu do zakładki „Grafiki” w oknie Progres.
- v77 (2.12): zlecenia w zakładce Progres układają się po 3 w rzędzie (2 na wąskim ekranie).
- v78 (2.12): klik w zlecenie (zakładka Zlecenia) otwiera opis: kto, gdzie, czego chce, co trzeba zrobić krok po kroku, nagroda i termin; przycisk powrotu do listy.
- v79 (2.12): dziennik zdarzeń na ekranie lokalizacji: 10 wpisów, widoczne 3 najnowsze (okno dopasowane do ich wysokości), starsze przewijane i przyciemnione.
- v80 (2.12): strój Świętego Mikołaja (public/img/mikolaj-*, źródła i skrypty gen.sh/fit.py w design/mikolaj), zakładka Stroje w Progres i przycisk w menu; wybór w localStorage menel_skin.
- v81 (2.12): Asortyment w menu: zdejmowanie torby/worka/wózka/roweru/hulajnogi/auta zmienia tylko wygląd (localStorage menel_off).
- v82 (2.12): easter egg: 7 stuknięć w linijkę wersji w ☰ daje KuKirina w bieżącej grze.
