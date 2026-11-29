R&G 6000P SIMULATOR – WERSJA 1.5
MPK TARNÓW – pakiet do publikacji przez HTTPS (np. GitHub Pages)

NOWOŚCI W WERSJI 1.5
- Po automatycznej zmianie kierunku aplikacja nie odtwarza komunikatu o linii ani o kierunku. Blokada obejmuje również komunikat zewnętrzny po otwarciu drzwi. Zapowiedzi przystanków i pozostałe komunikaty działają nadal.
- Dodano polski syntezator Piper TTS z modelem pl_PL-darkman-medium. Model i konfiguracja głosu są dołączone lokalnie do paczki; głos nie korzysta z głosów systemowych komputera ani telefonu.
- Zachowano działającą zmianę samego tekstu kierunku z wersji 1.4, bez przełączania wariantu trasy i bez zmiany kolejności przystanków.
- Zachowano automatyczne zakończenie kursu, zapisywanie danych w IndexedDB i dotychczasową konfigurację (19 linii, 368 przystanków, 10 komunikatów dodatkowych).

WAŻNE – DZIAŁANIE SYNTEZATORA
- Model głosu (około 60 MB) jest umieszczony w folderze voice/ i pobierany bezpośrednio z plików opublikowanej aplikacji.
- Silnik wykonawczy ONNX Runtime Web oraz moduł fonemizacji eSpeak-NG są w tej wersji ładowane z przypiętych wersji CDN przy pierwszym użyciu syntezatora. Oznacza to, że pierwsze uruchomienie głosu wymaga dostępu do internetu. Po pobraniu przeglądarka może wykorzystać własną pamięć podręczną, ale nie gwarantujemy pełnej pracy offline.
- Nie jest to usługa zewnętrznego generowania mowy: tekst zapowiedzi jest przetwarzany lokalnie w przeglądarce przez model Piper. Do CDN pobierane są jedynie biblioteki silnika.
- Pierwsza zapowiedź może być opóźniona, ponieważ aplikacja musi pobrać i załadować model. Po załadowaniu silnik pozostaje w pamięci do końca sesji.
- Do poprawnego działania potrzebna jest nowoczesna przeglądarka z obsługą WebAssembly i Web Audio API oraz publikacja przez HTTPS (np. GitHub Pages).

ZAWARTOŚĆ PACZKI
- index.html – aplikacja sterownika
- default-config.json – główna konfiguracja
- manifest.webmanifest – ustawienia PWA
- piper-browser.js – przeglądarkowy adapter syntezatora Piper
- voice/pl_PL-darkman-medium.onnx – model polskiego głosu
- voice/pl_PL-darkman-medium.onnx.json – konfiguracja modelu

PUBLIKACJA
1. Rozpakuj całe archiwum ZIP.
2. Prześlij wszystkie pliki i foldery z rg6000p_v15 do głównego katalogu repozytorium GitHub. Zachowaj strukturę folderów: plik index.html, default-config.json, piper-browser.js, manifest.webmanifest oraz folder voice muszą być na właściwych ścieżkach.
3. W GitHub wybierz Settings → Pages → Deploy from a branch → main → /(root) → Save.
4. Otwórz stronę przez adres HTTPS.
5. Pierwsze uruchomienie syntezatora może potrwać dłużej. Nie zamykaj strony podczas ładowania głosu.

DANE I KONFIGURACJA
Aplikacja zachowuje lokalną konfigurację z IndexedDB. Jeśli przeglądarka ma już zapisane dane z poprzedniej wersji, zostaną one zachowane zamiast automatycznego zastąpienia konfiguracją domyślną. Przed większymi zmianami wyeksportuj kopię bazy.

UWAGA
To jest wersja testowa. Sprawdź pierwsze uruchomienie zapowiedzi na komputerze i telefonie. Głos jest ten sam, ale szybkość generowania może zależeć od wydajności urządzenia.
