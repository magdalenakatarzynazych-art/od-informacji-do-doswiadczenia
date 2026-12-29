# Od informacji do doświadczenia

### Interaktywna prezentacja przedmiotu „Projektowanie i diagnozowanie doświadczania informacyjnego”

> **Status: Work in Progress (WIP): prototyp rozwijany.**
> Aplikacja jest udostępniana w celach demonstracyjnych i dydaktycznych. Jej treść, wygląd i funkcjonalności mogą się zmieniać.

## O projekcie

**„Od informacji do doświadczenia”** to interaktywne środowisko 3D przygotowane jako przestrzenna forma prezentacji przedmiotu **„Projektowanie i diagnozowanie doświadczania informacyjnego”**, realizowanego na kierunku **Zarządzanie informacją** na **Uniwersytecie Jagiellońskim**.

Koncepcja aplikacji opiera się na [sylabusie przedmiotu](https://sylabus.uj.edu.pl/pl/document/eac260af-97e9-4fef-a139-28260abf0113.pdf) oraz doświadczeniach dydaktycznych, projektowych i badawczych związanych z projektowaniem środowisk immersyjnych i badaniem doświadczania informacji. Inspiracje i przykłady zastosowań XR pochodzą m.in. z przedsięwzięć realizowanych w projekcie [CAPHE — *Communities and Artistic Participation in Hybrid Environments*](https://www.caphe.space/) oraz projekcie IMPULSE.

Aplikacja przedstawia zagadnienia przedmiotu w postaci wirtualnej, porannej polany, po której można się swobodnie poruszać. Główna trasa prowadzi przez etapy procesu projektowo-badawczego: rozpoznanie sytuacji informacyjnej i doświadczania informacji, opracowanie scenariusza, wybór formy prototypu, planowanie diagnozy i projekt końcowy.

Obok głównej trasy znajdują się „wyspy praktyki”, czyli odrębne miejsca prezentujące rzeczywiste przykłady projektowania i badania doświadczeń z wykorzystaniem XR. Należą do nich m.in. Dantean Echoes: Polish Reflections (Lizbona i Kraków, projekt CAPHE), doświadczenia AR w Artivive, AR Hunt w CAPHE we współpracy z Narratologies oraz Information Recomposition w projekcie IMPULSE. Wybrane przykłady wyposażono w przestrzenne tablice informacyjne zawierające fotografie, interaktywne karty ze szczegółami oraz odnośniki do dodatkowych materiałów dokumentacyjnych. Kolejne przykłady są stopniowo uzupełniane.

## Technologie

Aplikacja jest rozwijana jako **środowisko WebXR**, z wykorzystaniem:

- **A-Frame**: tworzenie sceny 3D i obsługa środowiska VR;
- **Three.js i WebGL**: renderowanie, efekty wizualne i animacje;
- **JavaScript, HTML i CSS**: interakcje, sterowanie i interfejs użytkownika.

Scena obejmuje m.in. animowane skupiska punktów tworzące napisy, przestrzenne tablice informacyjne, reagującą na obecność użytkownika roślinność oraz elementy atmosferyczne.

Przestrzenne tablice informacyjne wykorzystują dynamicznie generowane tekstury (CanvasTexture), łączące tekst i materiały wizualne. Wybrane fotografie osadzono bezpośrednio w aplikacji, aby zapewnić ich wyświetlanie na tablicach 3D niezależnie od osobnego wczytywania plików graficznych.

Dodatkowe podstrony dokumentacyjne wykorzystują HTML, CSS i JavaScript, z responsywnym układem oraz interaktywnymi galeriami zdjęć.

## Sposoby eksploracji

Aplikację można poznawać na kilka sposobów:

| Tryb | Możliwości |
| --- | --- |
| **Klawiatura i mysz** | Spacer w pierwszej osobie, rozglądanie się i otwieranie opisów. |
| **Kontroler do gier** | Nawigacja analogami i interakcje przyciskami (projekt testowany pod kątem układu DualShock 4). |
| **Gogle VR** | Eksploracja immersyjna na zgodnych urządzeniach i w przeglądarkach obsługujących WebXR. W projekcji VR nacisk położony jest na obraz środowiska 3D, bez standardowych nakładek interfejsu strony. |
| **Widok izometryczny** | Aktywny spacer z kamerą obserwującą przestrzeń z góry; obrót, pochylenie i oddalanie kamery oraz ujęcie „Cała polana”. |

**Podstawowe sterowanie na komputerze:** `WASD` lub strzałki — ruch; mysz — rozglądanie; `E` — otwarcie opisu; `M` — zmiana perspektywy; `R` — powrót na początek. W izometrii możliwa jest dodatkowo regulacja kamery i przybliżenia.

W trybie immersyjnym VR obraz jest prezentowany w goglach. Dostępność tego trybu zależy od urządzenia i przeglądarki; pełnoekranowy podgląd na monitorze nie jest równoznaczny z uruchomieniem sesji VR.

## Środowisko wirtualne

Scenografia została zaprojektowana jako otwarta polana, sprzyjająca swobodnej eksploracji i koncentracji na prezentowanych treściach. Środowisko obejmuje m.in.:
- drewniane ogrodzenie wyznaczające granice dostępnej przestrzeni;
- wieloplanowy krajobraz wykorzystujący perspektywę atmosferyczną;
- proceduralnie generowaną roślinność o zróżnicowanej geometrii, kolorystyce i animacji;
- dynamiczne efekty wiatru oraz reakcje roślinności na obecność użytkownika;
- animacje ptaków lecących w formacji klucza oraz sarny przemieszczającej się przez polanę i przeskakującej ogrodzenie.
Warstwa wizualna jest rozwijana z uwzględnieniem czytelności informacji, komfortu eksploracji oraz ograniczeń wydajnościowych środowisk WebXR. W renderowaniu roślinności wykorzystywany jest mechanizm LOD (Level of Detail), dostosowujący szczegółowość geometrii do odległości od użytkownika.

## Work in Progress

Projekt ma charakter prototypu dydaktycznego i eksperymentalnego. Jego rozwój obejmuje m.in. doskonalenie interakcji, warstwy wizualnej, dostępności różnych trybów eksploracji oraz prezentacji rzeczywistych zastosowań XR. Część fotografii, opisów przypadków i linków pozostaje do uzupełnienia.

Udostępnienie aplikacji na tym etapie umożliwia poznawanie jej kolejnych wersji i obserwowanie zmian w sposobach przestrzennej prezentacji informacji. Historia modyfikacji jest dostępna w repozytorium GitHub.

## Uruchomienie i publikacja

Stroną startową jest plik **`index.html`**. Projekt może być udostępniany przez **GitHub Pages** — jako statyczna strona internetowa obsługiwana przez przeglądarkę. Plik `index.html` oraz katalog `assets/` (gdy zawiera zdjęcia i inne zasoby) należy umieścić w głównym katalogu repozytorium.

Niektóre biblioteki i modele 3D mogą być pobierane z zewnętrznych źródeł; do poprawnego działania wszystkich funkcji potrzebne może być połączenie z internetem. Korzystanie z WebXR wymaga zgodnego urządzenia i bezpiecznego kontekstu HTTPS.

## Dokumentacja wybranych doświadczeń XR
### Dantean Echoes
Integralnym rozszerzeniem aplikacji są podstrony prezentujące wybrane realizacje projektowe:
- [Dantean Echoes — Lizbona, 2025](https://magdalenakatarzynazych-art.github.io/od-informacji-do-doswiadczenia/dantean-echoes/lizbona.html)
- [Dantean Echoes — Kraków, 2026](https://magdalenakatarzynazych-art.github.io/od-informacji-do-doswiadczenia/dantean-echoes/krakow.html)

Obie realizacje przygotowano w środowisku Spatial.io w ramach projektu [CAPHE](https://www.caphe.space/) i wydarzeń Transcultural Storytelling. Podstrony mają charakter demonstracyjny i dokumentacyjny. Zawierają podstawowe informacje o realizacjach, kontekście ich powstania, zastosowanej technologii oraz galerie zdjęć. W przyszłości mogą zostać uzupełnione o materiały wideo. Są to statyczne strony internetowe, dostępne niezależnie od środowiska WebXR i niewymagające korzystania z gogli VR.

### Information Recomposition

Autorski świat i studium przypadku badania doświadczenia informacyjnego w ramach projektu [IMPULSE](https://euimpulse.eu/) (WP1 / Task 1.1). Przykład adaptacji procedury badawczej do ograniczeń technicznych, czasowych, budżetowych i organizacyjnych, z wykorzystaniem technologii VR, obserwacji i ankiety. Scenariusz, realizacja świata i przeprowadzenie badania: Monika Krakowska i Magdalena Zych (UJ).
- [Information Recomposition : opis przypadku w warunkach ograniczeń](https://magdalenakatarzynazych-art.github.io/od-informacji-do-doswiadczenia/impulse/information-recomposition.html)

### AR Hunt

Seria terenowych doświadczeń rozszerzonej rzeczywistości (AR) zrealizowanych w ramach projektu CAPHE w latach 2024–2025 we Florencji, Lizbonie, Nairobi i Krakowie. Doświadczenia wykorzystywały technologię WebAR, kody QR oraz markery wizualne rozmieszczone w przestrzeni fizycznej.
- **Technologia AR i skanowanie 3D:** [Narratologies](https://narratologies.com/)
- **Realizacja artystyczna:** studenci FBAUL
- **Badania doświadczeń użytkowników:** Monika Krakowska, Magdalena Zych, Jakub Petri (UJ).
Przykład ilustruje projektowanie badań doświadczeń użytkowników w warunkach terenowych oraz wykorzystanie ich w iteracyjnym rozwijaniu doświadczeń AR.
- [AR Hunt: opis badań w ramach projektu CAPHE](https://magdalenakatarzynazych-art.github.io/od-informacji-do-doswiadczenia/ar-hunt/index.html)


## Przedmiot i prowadzące

**Uniwersytet Jagielloński, Wydział Zarządzania i Komunikacji Społecznej**  
Kierunek: **Zarządzanie informacją**  
Przedmiot: **Projektowanie i diagnozowanie doświadczania informacyjnego**  
Prowadzące: **Monika Krakowska i Magdalena Zych**

**Materiały odniesienia:** [Sylabus przedmiotu](https://sylabus.uj.edu.pl/pl/document/eac260af-97e9-4fef-a139-28260abf0113.pdf) · [CAPHE](https://www.caphe.space/)

## Prawa autorskie i zasady wykorzystania

Projekt jest udostępniany publicznie w celach demonstracyjnych, informacyjnych i dydaktycznych. Publiczna dostępność repozytorium nie oznacza udzielenia otwartej licencji na zawarte w nim materiały.

Kod, autorskie treści, fotografie oraz dokumentacja projektowa podlegają ochronie prawnoautorskiej. Ich dalsze rozpowszechnianie, modyfikowanie i wykorzystywanie wymaga zgody odpowiednich podmiotów uprawnionych, z uwzględnieniem obowiązujących przepisów, licencji materiałów zewnętrznych oraz warunków korzystania z platformy GitHub.
