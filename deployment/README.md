# Uruchomienie na serwerze idPlanera

Platforma działa jako osobny projekt Dockera (`ratownikmedyczny`) obok idPlanera.
Ruch HTTPS przyjmuje istniejący Caddy idPlanera i przez sieć `rm_edge` przekazuje go do kontenera `rm-app`.
Bazy obu serwisów są od siebie odcięte.

## Kolejność (ważna, żeby nie zatrzymać idPlanera)

1. **DNS** (panel Hostido, strefa ratownikmedyczny.eu): rekord `A` dla `nowy` → adres IP serwera idPlanera.
   Obecna strona pod `ratownikmedyczny.eu` działa dalej bez zmian.
2. **Serwer (root, jednorazowo):**
   ```sh
   docker network create rm_edge
   mkdir -p /opt/ratownikmedyczny /var/backups/ratownikmedyczny
   install -m 0755 rm-deploy /usr/local/sbin/rm-deploy      # plik z tego katalogu
   echo 'KONTO_WDROZENIOWE ALL=(root) NOPASSWD: /usr/local/sbin/rm-deploy' > /etc/sudoers.d/rm-deploy
   chmod 0440 /etc/sudoers.d/rm-deploy
   ```
   Plik `/opt/ratownikmedyczny/.env` (chmod 600) z wartościami: `RM_DB_PASSWORD`, `PANEL_PASSWORD` (min. 16 znaków),
   `SESSION_SECRET` (min. 32 znaki), `APP_BASE_URL=https://nowy.ratownikmedyczny.eu`, `NOTIFY_EMAIL`,
   opcjonalnie `RESEND_API_KEY` i `MAIL_FROM`.
3. **Sekrety repozytorium** (GitHub → Settings → Secrets → Actions): `RM_VPS_HOST`, `RM_VPS_USER`, `RM_VPS_PORT`,
   `RM_VPS_SSH_KEY`, `RM_VPS_KNOWN_HOSTS` (te same wartości co `IDP_VPS_*` w repo medplaner).
4. **Pierwsze wdrożenie:** Actions → Deploy → Run workflow. Kontener `rm-app` startuje w sieci `rm_edge`.
5. **Caddy idPlanera** (zmiana w repo medplaner, dopiero po krokach 1–4): usługa `caddy` dołącza do sieci
   zewnętrznej `rm_edge`, a w `deployment/Caddyfile` dochodzi blok:
   ```
   nowy.ratownikmedyczny.eu {
   	encode zstd gzip
   	header -Server
   	reverse_proxy rm-app:3000
   }
   ```

## Przełączenie docelowej domeny (osobna decyzja)

Po akceptacji wersji roboczej: pełna kopia obecnej strony z Hostido (pliki + baza), potem rekordy `A` dla
`ratownikmedyczny.eu` i `www` na serwer idPlanera, blok Caddy dla obu nazw i `APP_BASE_URL=https://ratownikmedyczny.eu`.
