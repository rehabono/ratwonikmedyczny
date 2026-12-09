-- Schemat platformy ratownikmedyczny.eu (idempotentny).
CREATE TABLE IF NOT EXISTS zapytania (
  id            bigserial PRIMARY KEY,
  utworzono     timestamptz NOT NULL DEFAULT now(),
  status        text NOT NULL DEFAULT 'nowe' CHECK (status IN ('nowe','w_toku','przekazane','zamkniete','spam')),
  nazwa_imprezy text NOT NULL,
  rodzaj        text NOT NULL,
  miejsce       text NOT NULL,
  uczestnicy    integer NOT NULL CHECK (uczestnicy > 0),
  podwyzszone_ryzyko boolean NOT NULL DEFAULT false,
  data_od       date NOT NULL,
  data_do       date NOT NULL,
  godziny       text,
  miejscowosc   text NOT NULL,
  wojewodztwo   text NOT NULL,
  organizator   text NOT NULL,
  osoba         text NOT NULL,
  email         text NOT NULL,
  telefon       text,
  uwagi         text,
  wymogi        jsonb NOT NULL,
  zgoda_przekazania boolean NOT NULL
);
CREATE INDEX IF NOT EXISTS zapytania_utworzono_idx ON zapytania (utworzono DESC);

CREATE TABLE IF NOT EXISTS firmy (
  id            bigserial PRIMARY KEY,
  utworzono     timestamptz NOT NULL DEFAULT now(),
  status        text NOT NULL DEFAULT 'zgloszona' CHECK (status IN ('zgloszona','zweryfikowana','odrzucona')),
  nazwa         text NOT NULL,
  nip           text NOT NULL,
  miejscowosc   text NOT NULL,
  wojewodztwa   text[] NOT NULL,
  uslugi        text[] NOT NULL,
  osoba         text NOT NULL,
  email         text NOT NULL,
  telefon       text NOT NULL,
  www           text,
  opis          text
);
CREATE INDEX IF NOT EXISTS firmy_utworzono_idx ON firmy (utworzono DESC);

CREATE TABLE IF NOT EXISTS lista_dyzurow (
  id            bigserial PRIMARY KEY,
  utworzono     timestamptz NOT NULL DEFAULT now(),
  rola          text NOT NULL CHECK (rola IN ('ratownik','firma')),
  imie          text NOT NULL,
  email         text NOT NULL,
  wojewodztwo   text NOT NULL,
  UNIQUE (email, rola)
);
