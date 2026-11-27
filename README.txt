R&G 6000P SIMULATOR – WERSJA 0.9
MPK TARNÓW – pakiet do publikacji przez HTTPS (np. GitHub Pages)

ZAWARTOŚĆ PAKIETU
- index.html – aplikacja sterownika
- default-config.json – główna konfiguracja przekazana do projektu (19 linii, 368 przystanków i 10 komunikatów dodatkowych)
- manifest.webmanifest – ustawienia instalacji strony jako aplikacji PWA

NOWOŚCI W WERSJI 0.9
- Ekran kierowcy pojawia się po zatwierdzeniu wyboru linii i kierunku.
- GPS można włączyć jeszcze przed rozpoczęciem kursu. Przed startem nie działają zapowiedzi ani obsługa przystanków.
- Przycisk „Rozpocznij kurs” znajduje się po lewej stronie, a GPS po prawej. Po starcie przycisk startu jest nieaktywny.
- Usunięto przycisk „Menu” z ekranu kursu.
- Kierunek wyświetlany na ekranie jest oddzielony od tekstu zapowiedzi głosowej linii i kierunku.
- Można skonfigurować automatyczną zmianę kierunku po opuszczeniu strefy wybranego przystanku.
- Można tworzyć linie z jednym kierunkiem, np. trasy okrężne.
- Tryb administratora jest domyślnie zablokowany i wymaga logowania. Po wylogowaniu lub ponownym uruchomieniu aplikacji edycja jest ponownie zablokowana.
- Zachowano męski preferowany głos polskiego syntezatora mowy, zapowiedzi przystanków, komunikaty końcowe, GPS i komunikaty dodatkowe.

PIERWSZE URUCHOMIENIE
1. Rozpakuj całe archiwum ZIP.
2. Prześlij wszystkie pliki z tego folderu do głównego katalogu repozytorium GitHub (index.html i default-config.json muszą leżeć obok siebie).
3. W GitHub wybierz Settings → Pages → Deploy from a branch → main → /(root) → Save.
4. Otwórz opublikowany adres HTTPS w Chrome na telefonie.
5. Przy pierwszym uruchomieniu aplikacja pobierze default-config.json i zapisze konfigurację lokalnie w pamięci przeglądarki.

WAŻNE: nie usuwaj ani nie zmieniaj nazwy default-config.json. Bez tego pliku pierwsze uruchomienie nie załaduje przygotowanej konfiguracji. Jeśli przeglądarka ma już dane wersji 0.9, zachowa lokalne zmiany zamiast nadpisywać je plikiem domyślnym.

ADMINISTRATOR I BEZPIECZEŃSTWO
- Wejdź w Ustawienia → Zaloguj administratora.
- Hasło administratora to hasło ustalone podczas prac nad projektem.
- Po zalogowaniu pojawią się opcje edycji linii, przystanków i komunikatów.
- Wyloguj administratora po zakończeniu zmian.
- Zablokuj konfigurację na urządzeniu, jeśli chcesz używać go w trybie użytkownika.
- Uwaga techniczna: jest to aplikacja statyczna działająca w przeglądarce. Hasło jest sprawdzane po stronie kodu aplikacji, więc nie stanowi zabezpieczenia serwerowego przed osobą, która ma dostęp do plików źródłowych lub narzędzi deweloperskich. Nie traktuj go jako ochrony danych poufnych.

GPS NA ANDROIDZIE
- Włącz lokalizację systemową.
- W Chrome dla opublikowanej strony ustaw uprawnienie Lokalizacja na Zezwalaj.
- GPS wymaga HTTPS lub localhost. Nie uruchamiaj pliku HTML bezpośrednio z menedżera plików.
- Działanie lokalizacji w tle po zablokowaniu ekranu zależy od ograniczeń Androida i przeglądarki.

DANE
Konfiguracja oraz zmiany wprowadzone przez administratora są zapisywane lokalnie w pamięci przeglądarki na danym urządzeniu. Eksportuj kopię konfiguracji przed większymi zmianami. GitHub Pages nie synchronizuje automatycznie danych pomiędzy urządzeniami.
