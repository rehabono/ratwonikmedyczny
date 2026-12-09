// Prosty limit wysyłek formularzy na adres IP (w pamięci jednej instancji).
const okno = 60 * 60 * 1000;
const proby = new Map<string, number[]>();

export function przekroczono(ip: string, max = 8): boolean {
  const teraz = Date.now();
  const lista = (proby.get(ip) ?? []).filter((t) => teraz - t < okno);
  lista.push(teraz);
  proby.set(ip, lista);
  if (proby.size > 5000) for (const [k, v] of proby) if (v.every((t) => teraz - t >= okno)) proby.delete(k);
  return lista.length > max;
}
