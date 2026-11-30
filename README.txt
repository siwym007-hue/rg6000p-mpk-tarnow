R&G 6000P SIMULATOR – WERSJA 1.5.1
MPK TARNÓW – pakiet do publikacji przez HTTPS (np. GitHub Pages)

ZMIANY W WERSJI 1.5.1
- Po automatycznej zmianie kierunku aplikacja nie odtwarza komunikatu o linii ani o kierunku. Blokada obejmuje również komunikat zewnętrzny po otwarciu drzwi. Zapowiedzi przystanków i pozostałe komunikaty działają nadal.
- Zachowano polski syntezator Piper TTS z modelem pl_PL-darkman-medium. Model, konfiguracja głosu i wszystkie biblioteki silnika są dołączone lokalnie do paczki; głos nie korzysta z głosów systemowych komputera ani telefonu.
- Zachowano działającą zmianę samego tekstu kierunku z wersji 1.4, bez przełączania wariantu trasy i bez zmiany kolejności przystanków.
- Zachowano automatyczne zakończenie kursu, zapisywanie danych w IndexedDB i dotychczasową konfigurację (19 linii, 368 przystanków, 10 komunikatów dodatkowych).

WAŻNE – DZIAŁANIE SYNTEZATORA
- Model głosu (około 60 MB) znajduje się w folderze voice/.
- Biblioteki ONNX Runtime Web, pliki WebAssembly oraz moduł fonemizacji eSpeak-NG znajdują się lokalnie w folderze vendor/. Nie są pobierane z CDN.
- Tekst zapowiedzi jest przetwarzany lokalnie w przeglądarce przez model Piper. Po opublikowaniu całej paczki na GitHub Pages silnik nie wymaga zewnętrznych bibliotek CDN.
- Pierwsza zapowiedź może być opóźniona, ponieważ aplikacja musi pobrać i załadować model. Po załadowaniu silnik pozostaje w pamięci do końca sesji.
- Do poprawnego działania potrzebna jest nowoczesna przeglądarka z obsługą WebAssembly i Web Audio API oraz publikacja przez HTTPS (np. GitHub Pages).

ZAWARTOŚĆ PACZKI
- index.html – aplikacja sterownika
- default-config.json – główna konfiguracja
- manifest.webmanifest – ustawienia PWA
- piper-browser.js – przeglądarkowy adapter syntezatora Piper
- vendor/ort/ – ONNX Runtime Web oraz pliki WebAssembly
- vendor/phonemize/ – moduł eSpeak-NG i dane fonemizatora
- voice/pl_PL-darkman-medium.onnx – model polskiego głosu
- voice/pl_PL-darkman-medium.onnx.json – konfiguracja modelu

PUBLIKACJA
1. Rozpakuj całe archiwum ZIP.
2. Prześlij wszystkie pliki i foldery z rg6000p_v151 do głównego katalogu repozytorium GitHub. Zachowaj strukturę folderów: plik index.html, default-config.json, piper-browser.js, manifest.webmanifest oraz folder voice muszą być na właściwych ścieżkach.
3. W GitHub wybierz Settings → Pages → Deploy from a branch → main → /(root) → Save.
4. Otwórz stronę przez adres HTTPS.
5. Pierwsze uruchomienie syntezatora może potrwać dłużej. Nie zamykaj strony podczas ładowania głosu.

DANE I KONFIGURACJA
Aplikacja zachowuje lokalną konfigurację z IndexedDB. Jeśli przeglądarka ma już zapisane dane z poprzedniej wersji, zostaną one zachowane zamiast automatycznego zastąpienia konfiguracją domyślną. Przed większymi zmianami wyeksportuj kopię bazy.

UWAGA
To jest wersja testowa. Sprawdź pierwsze uruchomienie zapowiedzi na komputerze i telefonie. Głos jest ten sam, ale szybkość generowania może zależeć od wydajności urządzenia.
