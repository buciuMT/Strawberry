# Plan de Testare - Strawberry Project



## 1. Prezentare Generală a Strategiei de Testare
Acest document definește planul de asigurare a calității pentru ecosistemul **Strawberry**. În etapa curentă de dezvoltare, eforturile de testare sunt concentrate pe componenta de interacțiune directă cu utilizatorul: **Extensia de Browser** (`apps/browser-extension`).

Această componentă este critică pentru ecosistem, facilitând salvarea rapidă a conținutului. Strategia validează funcționalitățile cheie: autentificarea (sincronizarea securizată cu aplicația web), captura de conținut și interacțiunea cu API-ul backend.

## 2. Metodologie și Nivele de Testare
Arhitectura de testare a proiectului este structurată pe două nivele principale, asigurând atât corectitudinea codului, cât și experiența utilizatorului:

* **Nivelul 1: Teste Unitare & de Integrare (Vitest)**
    * **Scop:** Verifică logica de business izolată, utilitarele și serviciile interne.
    * **Tehnică:** Utilizează `wxt/testing/fake-browser` pentru a simula API-urile native ale browser-ului (storage, runtime) fără a necesita un browser real.

* **Nivelul 2: Teste End-to-End (Playwright)**
    * **Scop:** Verifică fluxurile complete de utilizare într-un mediu real.
    * **Tehnică:** Lansează extensia într-un context Chrome controlat, validând interacțiunea vizuală și funcțională cu popup-ul.

## 3. Acoperire Teste: Modulul Browser Extension
Testele implementate sunt împărțite în funcție de tipul lor și locația în structura de fișiere.

### 3.1. Teste Unitare (`services/` și `utils/`)
Rulate prin framework-ul **Vitest**.

#### A. Servicii (`services/capture.test.ts`)
Validează logica de captură și upload a conținutului:
* **Upload cu succes:** Verifică fluxul complet de obținere a URL-ului presemnat, upload-ul efectiv (prin *mocked fetch*) și notificarea API-ului.
* **Actualizare Storage:** Verifică dacă starea bookmark-ului (`saved`) este persistată corect în storage-ul local imediat după upload.
* **Gestionare Erori:** Simulează erori de rețea (ex: upload S3 eșuat) și validează setarea stării de eroare (`error`) în storage.
* **Normalizare URL:** Asigură că URL-urile salvate ca chei în storage sunt curățate de parametri inutili (`utm`, `ref`) pentru consistență.

#### B. Utilitare (`utils/`)
Testarea funcțiilor ajutătoare și a clienților API:

* **API Client (`utils/api-client.test.ts`):**
    * **Validare Token:** Aruncă eroare dacă nu există token de sesiune sau utilizatorul nu este autentificat.
    * **Creare Client:** Verifică instanțierea corectă a clientului SDK `strawberry` cu header-ele de autentificare necesare (Cookie).
    * **Mocking:** Utilizează mock-uri pentru `auth-client` și `storage` pentru a simula diverse stări de autentificare.

* **Procesare URL (`utils/url.test.ts`):**
    * **Normalizare:** Verifică eliminarea parametrilor de tracking (`utm_*`, `ref`) și a hash-urilor (`#`), păstrând parametrii relevanți (ex: `q`).
    * **Validare:** Verifică distincția corectă între URL-uri valide (HTTP/HTTPS) și string-uri invalide.

* **Hook-uri React (`utils/use-bookmark-status.test.ts`):**
    * **Stare Inițială:** Verifică returnarea stării `idle` când storage-ul este gol.
    * **Reactivitate:** Verifică actualizarea stării în componentă în timp real când datele din storage se modifică.
    * **Izolare:** Asigură că starea este urmărită independent pentru URL-uri diferite.

### 3.2. Teste End-to-End (`e2e/`)
Rulate prin **Playwright** într-un context Chromium.

#### A. Sincronizare Autentificare (`e2e/auth-sync.spec.ts`)
* **Precondiție:** Se bazează pe setup-ul global de autentificare (`auth.setup.ts`).
* **Verificare UI:** Deschide popup-ul extensiei (`popup.html`) și validează că interfața reflectă starea de utilizator logat (ex: butonul "Save" este vizibil, iar butonul "Log in" este ascuns).
* **Verificare Date:** Validează capacitatea extensiei de a citi cookie-urile și starea de autentificare partajată cu aplicația web.

#### B. Smoke Tests (`e2e/example.spec.ts`)
* **Verificare de bază:** Teste generate de Playwright pentru a confirma că extensia se încarcă corect (verificare titlu, prezență link-uri). *Notă: Acestea servesc ca bază pentru scenarii viitoare.*

## 4. Unelte și Configurare (Tooling Stack)
Infrastructura de testare a proiectului se bazează pe următoarele configurații:

* **Test Runner Unit:** `vitest` (împreună cu `@vitest/browser-playwright` și `@vitest/ui`).
* **Test Runner E2E:** `@playwright/test`.
* **Mocking & Simulation:** `vi` (Vitest) și `fakeBrowser` (WXT) pentru API-urile Chrome/WebExtension.
* **Fișiere de Configurare:**
    * `vitest.config.ts`: Configurare specifică pentru unit tests.
    * `playwright.config.ts`: Configurare pentru E2E (browsere, directoare test).
    * `wxt.config.ts`: Configurare build extensie necesară pentru mediu de test.

## 5. Execuție Teste
Comenzile standard definite în `package.json` pentru rularea suitelor de teste:

| Comandă | Descriere | Tip Test |
| :--- | :--- | :--- |
| `pnpm test` | Rulează testele unitare în interfața UI Vitest (Watch mode) | Unit |
| `pnpm test:playwright` | Rulează toate testele E2E în mod headless (CI/CD) | E2E |
| `pnpm test:playwright:ui` | Rulează testele E2E cu interfață vizuală pentru debugging | E2E |