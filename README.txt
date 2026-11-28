R&G 6000P SIMULATOR – WERSJA 1.4 (WERSJA TESTOWA)
MPK TARNÓW – pakiet do publikacji przez HTTPS (np. GitHub Pages)

ZAWARTOŚĆ PAKIETU
- index.html – aplikacja sterownika
- default-config.json – główna konfiguracja przekazana do projektu (19 linii, 368 przystanków i 10 komunikatów dodatkowych)
- manifest.webmanifest – ustawienia instalacji strony jako aplikacji PWA

ZMIANY W WERSJI 1.4
- Na ekranie startowym podpis zmieniono na „Twórca: Mateusz Siwy”.
- Poprawiono mechanizm zmiany kierunku po opuszczeniu przystanku. Aplikacja nie przełącza wariantu trasy ani kolejności przystanków.
- Zmiana kierunku jest wykonywana na podstawie ID przystanku z bieżącej trasy, a nie tylko nazwy.
- Lista przystanków wyzwalających zmianę jest ograniczona do przystanków wpisanych w trasę danego kierunku. Lista aktualizuje się podczas edycji trasy.
- Przy zapisie aplikacja sprawdza, czy wybrany przystanek należy do trasy i ma współrzędne GPS.
- Po ręcznym zaliczeniu przystanku ekran od razu przechodzi do następnego przystanku. Aplikacja osobno monitoruje opuszczenie strefy POPRZEDNIEGO przystanku, aby wtedy zmienić sam tekst kierunku. Dzięki temu obserwowanie poprzedniej strefy nie blokuje przejścia do kolejnego przystanku.
- Po opuszczeniu strefy bez ręcznego zaliczenia aplikacja również przechodzi do następnego przystanku i stosuje zmianę kierunku, jeśli skonfigurowano taki przystanek. Wyjście ze strefy po ręcznym zaliczeniu jest potwierdzane dwoma kolejnymi odczytami GPS poza promieniem, aby ograniczyć przypadkowe przełączenia przez skoki GPS.
- Tekst zmienionego kierunku jest używany również w zapowiedzi linii/kierunku oraz w komunikacie zewnętrznym po otwarciu drzwi.
- Zachowano automatyczne zakończenie kursu po zaliczeniu ostatniego przystanku albo opuszczeniu jego strefy.
- Zachowano zapis danych w IndexedDB i migrację starszego zapisu localStorage.

JAK USTAWIĆ ZMIANĘ KIERUNKU
1. Zaloguj się jako administrator i otwórz edycję odpowiedniej linii.
2. W polu „Przystanki kierunku” pozostaw pełną kolejność przystanków.
3. W polu „Przystanek, po którego opuszczeniu zmieni się sam kierunek” wybierz przystanek z tej trasy. Lista zawiera wyłącznie przystanki rozpoznane w polu trasy.
4. W polu „Nowy tekst kierunku po opuszczeniu przystanku” wpisz nowy napis, np. „Pułaskiego”.
5. Zapisz linię. Przystanek wyzwalający musi mieć współrzędne GPS.
6. Podczas kursu GPS musi być aktywny. Po ręcznym zaliczeniu ekran od razu pokaże następny przystanek. Po wyjechaniu poza promień poprzedniego przystanku aplikacja zmieni sam kierunek. Jeśli przystanek nie zostanie ręcznie zaliczony, wyjazd ze strefy przełączy na następny przystanek i ewentualnie zmieni kierunek.

PRZYKŁAD – LINIA 5
W dołączonej konfiguracji linia 5 ma już ustawiony przykład: początkowy kierunek „Wiśniowa”, przystanek wyzwalający „Nowodąbrowska - Świerkowa” i nowy kierunek „Pułaskiego”. Po opuszczeniu strefy tego przystanku ekran zmieni sam napis kierunku na „Pułaskiego”. Następnym przystankiem pozostanie „Wiśniowa”, zgodnie z kolejnością trasy. Ustawienie dodano do obu zapisanych wariantów linii 5.

WAŻNE – GŁOS SYNTEZATORA
Zapowiedzi nadal korzystają z syntezatora mowy dostępnego w przeglądarce. Oznacza to, że głos może różnić się między komputerem a telefonem. Własny, wbudowany polski model męskiego głosu nie jest jeszcze dołączony. Do jego wdrożenia potrzebny jest model TTS oraz przeglądarkowy silnik wykonawczy; nie należy traktować tego elementu jako naprawionego w wersji 1.2.

PIERWSZE URUCHOMIENIE I PUBLIKACJA
1. Rozpakuj całe archiwum ZIP.
2. Prześlij wszystkie pliki z folderu rg6000p_v14 do głównego katalogu repozytorium GitHub. Pliki index.html i default-config.json muszą leżeć obok siebie.
3. W GitHub wybierz Settings → Pages → Deploy from a branch → main → /(root) → Save.
4. Otwórz opublikowany adres HTTPS w Chrome na telefonie.
5. Przy pierwszym uruchomieniu aplikacja pobierze default-config.json i zapisze konfigurację lokalnie w pamięci przeglądarki.

WAŻNE: nie usuwaj ani nie zmieniaj nazwy default-config.json. Jeśli przeglądarka ma już zapisane dane z wcześniejszej wersji, aplikacja zachowa lokalną konfigurację zamiast nadpisywać ją plikiem domyślnym.

ADMINISTRATOR I BEZPIECZEŃSTWO
- Wejdź w Ustawienia → Zaloguj administratora.
- Po zalogowaniu pojawią się opcje edycji linii, przystanków i komunikatów.
- Wyloguj administratora po zakończeniu zmian.
- Jest to aplikacja statyczna. Hasło jest sprawdzane po stronie kodu i nie stanowi zabezpieczenia serwerowego.

GPS NA ANDROIDZIE
- Włącz lokalizację systemową.
- W Chrome dla opublikowanej strony ustaw uprawnienie Lokalizacja na Zezwalaj.
- GPS wymaga HTTPS lub localhost. Nie uruchamiaj pliku HTML bezpośrednio z menedżera plików.
- Aby zmiana kierunku i automatyczne przejście między przystankami działały, przystanki muszą mieć współrzędne GPS.

DANE
Konfiguracja i zmiany administratora są zapisywane lokalnie w IndexedDB na danym urządzeniu i w danej przeglądarce. Dane nie synchronizują się automatycznie między komputerem a telefonem. Eksportuj kopię konfiguracji przed większymi zmianami.


WERSJA 1.4 – poprawka reguł zmiany kierunku:
- Reguła zmiany kierunku jest dopasowywana zarówno po ID przystanku, jak i po jego nazwie.
- Przy pierwszym uruchomieniu wersji 1.4 brakujące reguły są uzupełniane z dołączonej konfiguracji wzorcowej (bez nadpisywania poprawnie zapisanych ustawień).
- Na ekranie kursu wyświetlana jest informacja o przystanku wyzwalającym i kierunku docelowym.
- Zmiana kierunku po ręcznym zaliczeniu następuje po dwóch odczytach GPS poza strefą poprzedniego przystanku.
