# Analiza de Securitate - Proiect Strawberry

Acest document subliniază vectorii de atac identificați și măsurile defensive implementate în arhitectura sistemului.

## 1. Identificarea Riscurilor (Threat Model)


### A. Securitate Backend & API
* **SQL Injection:** Injectarea de comenzi malițioase în interogările bazei de date.

### B. Securitate AI
* **Indirect Prompt Injection:** Manipularea LLM-ului prin text invizibil ascuns în paginile salvate de utilizator.
* **Denial of Service (DoS):** Blocarea sistemului prin suprasolicitarea serviciului AI cu cereri costisitoare.

---

## 2. Tactici de Mitigare Implementate

### I. Autentificare și Autorizare
* **HttpOnly & Secure Cookies:** Token-urile de sesiune sunt invizibile pentru JavaScript, prevenind furtul prin XSS.
* **Middleware de Autorizare:** Validare strictă a posesiei pentru fiecare cerere de acces la resurse.

### II. Arhitectură Defensivă (Rust & NATS)
* **Type Safety & SQLx:** Utilizarea Rust și a librăriei `sqlx` elimină vulnerabilitățile de memorie și SQL Injection la nivel de compilare.
* **Procesare Asincronă:** Utilizarea cozilor de mesaje **NATS** decuplează procesarea AI de API, prevenind blocajele (DoS) la trafic intens.

### III. Infrastructură
* **Izolare Rețea:** Serviciile interne (DB, AI, Queue) rulează într-o rețea Docker privată, fără expunere publică.
* **Secret Management:** Credențialele sunt injectate exclusiv prin variabile de mediu, nu sunt stocate în cod.