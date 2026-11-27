R&G 6000P SIMULATOR – WERSJA 1.0 (WERSJA ROBOCZA)
MPK TARNÓW – pakiet do publikacji przez HTTPS (np. GitHub Pages)

ZAWARTOŚĆ PAKIETU
- index.html – aplikacja sterownika
- default-config.json – główna konfiguracja przekazana do projektu (19 linii, 368 przystanków i 10 komunikatów dodatkowych)
- manifest.webmanifest – ustawienia instalacji strony jako aplikacji PWA

ZMIANY W WERSJI 1.0
- Na ekranie startowym dodano podpis „Autor: Mateusz Siwy”.
- Na ekranie kursu numer linii pozostaje po lewej, a sam kierunek jest wyśrodkowany.
- Pola zapowiedzi głosowej linii i kierunku znajdują się wewnątrz ustawień każdego kierunku.
- Dodano przycisk odsłuchu zapowiedzi linii i kierunku podczas konfiguracji.
- Automatyczna zmiana po opuszczeniu wybranego przystanku zmienia wyłącznie tekst kierunku. Nie przełącza trasy ani kolejności przystanków.
- Dodano opcję komunikatów zewnętrznych po otwarciu drzwi. Opcja jest domyślnie włączona i można ją wyłączyć w ustawieniach.
- Zachowano bazę linii, przystanków i komunikatów dodatkowych.

WAŻNE – GŁOS SYNTEZATORA
W tej wersji podgląd zapowiedzi i komunikaty nadal korzystają z syntezatora dostępnego w przeglądarce. Nie jest to jeszcze własny, dołączony do aplikacji model głosu. Wymaga to dołączenia polskiego modelu męskiego TTS oraz silnika WASM; ten element pozostaje do wdrożenia i przetestowania.

PIERWSZE URUCHOMIENIE
1. Rozpakuj całe archiwum ZIP.
2. Prześlij wszystkie pliki z tego folderu do głównego katalogu repozytorium GitHub (index.html i default-config.json muszą leżeć obok siebie).
3. W GitHub wybierz Settings → Pages → Deploy from a branch → main → /(root) → Save.
4. Otwórz opublikowany adres HTTPS w Chrome na telefonie.
5. Przy pierwszym uruchomieniu aplikacja pobierze default-config.json i zapisze konfigurację lokalnie w pamięci przeglądarki.

WAŻNE: nie usuwaj ani nie zmieniaj nazwy default-config.json. Jeśli przeglądarka ma już dane wersji 0.9, zachowa lokalne zmiany zamiast nadpisywać je plikiem domyślnym.

ADMINISTRATOR I BEZPIECZEŃSTWO
- Wejdź w Ustawienia → Zaloguj administratora.
- Po zalogowaniu pojawią się opcje edycji linii, przystanków i komunikatów.
- Wyloguj administratora po zakończeniu zmian.
- Uwaga: jest to aplikacja statyczna. Hasło jest sprawdzane po stronie kodu i nie stanowi zabezpieczenia serwerowego.

GPS NA ANDROIDZIE
- Włącz lokalizację systemową.
- W Chrome dla opublikowanej strony ustaw uprawnienie Lokalizacja na Zezwalaj.
- GPS wymaga HTTPS lub localhost. Nie uruchamiaj pliku HTML bezpośrednio z menedżera plików.

DANE
Konfiguracja i zmiany administratora są zapisywane lokalnie w pamięci przeglądarki na danym urządzeniu. Eksportuj kopię konfiguracji przed większymi zmianami.
