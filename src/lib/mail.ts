// Wysyłka e-maili przez Resend. Bez klucza wiadomość trafia tylko do logu serwera.
export type Mail = { to: string; subject: string; text: string; replyTo?: string };

export async function wyslij(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || "ratownikmedyczny.eu <kontakt@ratownikmedyczny.eu>";
  if (!key) {
    console.info(`[mail] (bez wysyłki) do=${mail.to} temat=${mail.subject}`);
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text, reply_to: mail.replyTo }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`[mail] błąd ${res.status}`);
    return res.ok;
  } catch (e) {
    console.error("[mail] wyjątek", e instanceof Error ? e.message : e);
    return false;
  }
}

export async function powiadomZespol(subject: string, text: string, replyTo?: string) {
  const to = process.env.NOTIFY_EMAIL;
  if (to) await wyslij({ to, subject, text, replyTo });
  else console.info(`[mail] brak NOTIFY_EMAIL: ${subject}`);
}
