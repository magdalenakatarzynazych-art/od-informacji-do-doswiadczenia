# Od informacji do doświadczenia

### Interaktywna prezentacja przedmiotu „Projektowanie i diagnozowanie doświadczania informacyjnego”

> **Status: Work in Progress (WIP) — prototyp rozwijany.**
> Aplikacja jest udostępniana w celach demonstracyjnych i dydaktycznych. Jej treść, wygląd i funkcjonalności mogą się zmieniać.

## O projekcie

**„Od informacji do doświadczenia”** to interaktywne środowisko 3D przygotowane jako przestrzenna forma prezentacji przedmiotu **„Projektowanie i diagnozowanie doświadczania informacyjnego”**, realizowanego na kierunku **Zarządzanie informacją** na **Uniwersytecie Jagiellońskim**.

Koncepcja aplikacji opiera się na [sylabusie przedmiotu](https://sylabus.uj.edu.pl/pl/document/eac260af-97e9-4fef-a139-28260abf0113.pdf) oraz doświadczeniach dydaktycznych, projektowych i badawczych związanych z projektowaniem środowisk immersyjnych i badaniem doświadczania informacji. Inspiracje i przykłady zastosowań XR pochodzą m.in. z przedsięwzięć realizowanych w projekcie [CAPHE — *Communities and Artistic Participation in Hybrid Environments*](https://www.caphe.space/) oraz projekcie IMPULSE.

Aplikacja przedstawia zagadnienia przedmiotu w postaci **wirtualnej, porannej polany**, po której można się swobodnie poruszać. Główna trasa prowadzi przez etapy procesu projektowo-badawczego: rozpoznanie sytuacji informacyjnej i doświadczania informacji, opracowanie scenariusza, wybór formy prototypu, planowanie diagnozy i projekt końcowy.

Obok tej trasy znajdują się **„wyspy praktyki”** — odrębne miejsca prezentujące przykłady projektowania i badań z wykorzystaniem XR. Należą do nich m.in. Transcultural Storytelling w CAPHE (Lizbona i Kraków), doświadczenia AR w Artivive, AR Hunt w CAPHE we współpracy z Narratologies oraz Information Recomposition w projekcie IMPULSE. Opisy, fotografie i odnośniki do materiałów źródłowych są stopniowo uzupełniane.

## Technologie

Aplikacja jest rozwijana jako **środowisko WebXR**, z wykorzystaniem:

- **A-Frame** — tworzenie sceny 3D i obsługa środowiska VR;
- **Three.js i WebGL** — renderowanie, efekty wizualne i animacje;
- **JavaScript, HTML i CSS** — interakcje, sterowanie i interfejs użytkownika.

Scena obejmuje m.in. animowane skupiska punktów tworzące napisy, przestrzenne tablice informacyjne, reagującą na obecność użytkownika roślinność oraz elementy atmosferyczne.

## Sposoby eksploracji

Aplikację można poznawać na kilka sposobów:

| Tryb | Możliwości |
| --- | --- |
| **Klawiatura i mysz** | Spacer w pierwszej osobie, rozglądanie się i otwieranie opisów. |
| **Kontroler do gier** | Nawigacja analogami i interakcje przyciskami (projekt testowany pod kątem układu DualShock 4). |
| **Gogle VR** | Eksploracja immersyjna na zgodnych urządzeniach i w przeglądarkach obsługujących WebXR. W projekcji VR nacisk położony jest na obraz środowiska 3D, bez standardowych nakładek interfejsu strony. |
| **Widok izometryczny** | Aktywny spacer z kamerą obserwującą przestrzeń z góry; obrót, pochylenie i oddalanie kamery oraz ujęcie „Cała polana”. |

**Podstawowe sterowanie na komputerze:** `WASD` lub strzałki — ruch; mysz — rozglądanie; `E` — otwarcie opisu; `M` — zmiana perspektywy; `R` — powrót na początek. W izometrii możliwa jest dodatkowo regulacja kamery i przybliżenia.

W trybie immersyjnym VR obraz jest prezentowany w goglach. Dostępność tego trybu zależy od urządzenia i przeglądarki; pełnoekranowy podgląd na monitorze **nie jest równoznaczny** z uruchomieniem sesji VR.

## Work in Progress

Projekt ma charakter **prototypu dydaktycznego i eksperymentalnego**. Jego rozwój obejmuje m.in. doskonalenie interakcji, warstwy wizualnej, dostępności różnych trybów eksploracji oraz prezentacji rzeczywistych zastosowań XR. Część fotografii, opisów przypadków i linków pozostaje do uzupełnienia.

Udostępnienie aplikacji na tym etapie umożliwia poznawanie jej kolejnych wersji i obserwowanie zmian w sposobach przestrzennej prezentacji informacji. Historia modyfikacji jest dostępna w repozytorium GitHub.

## Uruchomienie i publikacja

Stroną startową jest plik **`index.html`**. Projekt może być udostępniany przez **GitHub Pages** — jako statyczna strona internetowa obsługiwana przez przeglądarkę. Plik `index.html` oraz katalog `assets/` (gdy zawiera zdjęcia i inne zasoby) należy umieścić w głównym katalogu repozytorium.

Niektóre biblioteki i modele 3D mogą być pobierane z zewnętrznych źródeł; do poprawnego działania wszystkich funkcji potrzebne może być połączenie z internetem. Korzystanie z WebXR wymaga zgodnego urządzenia i bezpiecznego kontekstu HTTPS.

## Przedmiot i prowadzące

**Uniwersytet Jagielloński — Wydział Zarządzania i Komunikacji Społecznej**  
Kierunek: **Zarządzanie informacją**  
Przedmiot: **Projektowanie i diagnozowanie doświadczania informacyjnego**  
Prowadzące: **Monika Krakowska i Magdalena Zych**

**Materiały odniesienia:** [Sylabus przedmiotu](https://sylabus.uj.edu.pl/pl/document/eac260af-97e9-4fef-a139-28260abf0113.pdf) · [CAPHE](https://www.caphe.space/)
