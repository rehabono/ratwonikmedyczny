# ratownikmedyczny.eu

Platforma dla organizatorów imprez, firm medycznych i ratowników:

- **Planer** (`/planer`): minimalne zabezpieczenie medyczne imprezy według Dz.U. 2012 poz. 181 (`src/lib/wymogi.ts`, testy w `tests/`).
- **Zapytanie do firm** (`/zapytanie`): organizator wysyła jedno zapytanie, trafia do panelu i na e-mail zespołu.
- **Dla firm** (`/dla-firm`): cennik i zgłoszenie firmy do weryfikacji.
- **Giełda dyżurów** (`/dyzury`): na razie lista oczekujących; kolejny etap na silniku idPlanera.
- **Panel obsługi** (`/panel`): zapytania, firmy, lista oczekujących (hasło `PANEL_PASSWORD`).

Next.js 16, React 19, TypeScript, PostgreSQL 17. Schemat bazy: `db/schema.sql` (nakładany automatycznie przy starcie).

```sh
npm ci
cp .env.example .env.local   # uzupełnij DATABASE_URL i hasła
npm run dev
npm test && npm run typecheck && npm run build
```

Wdrożenie: `deployment/README.md`.
