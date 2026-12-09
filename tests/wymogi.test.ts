import { test } from "node:test";
import assert from "node:assert/strict";
import { obliczWymogi, progImprezyMasowej } from "../src/lib/wymogi.ts";

const std = (n: number) => obliczWymogi({ rodzaj: "artystyczna", miejsce: "otwarty", uczestnicy: n, podwyzszoneRyzyko: false });
const ryz = (n: number) => obliczWymogi({ rodzaj: "mecz", miejsce: "otwarty", uczestnicy: n, podwyzszoneRyzyko: false });
const r = (w: ReturnType<typeof std>) => [w.zespolyZLekarzem, w.zespolyBezLekarza, w.zespolyDowolne, w.patrole, w.punkty];

test("§ 2: progi zespołów, patroli i punktów", () => {
  assert.deepEqual(r(std(1000)), [0, 1, 0, 1, 0]);
  assert.deepEqual(r(std(5000)), [0, 1, 0, 1, 0]);
  assert.deepEqual(r(std(5001)), [1, 1, 0, 2, 0]);
  assert.deepEqual(r(std(10001)), [1, 1, 0, 2, 1]);
  assert.deepEqual(r(std(25001)), [1, 2, 0, 4, 1]);
  assert.deepEqual(r(std(65000)), [1, 2, 0, 7, 2]);
  assert.deepEqual(r(std(65001)), [1, 2, 1, 8, 2]);
  assert.deepEqual(r(std(110001)), [1, 2, 1, 11, 3]);
});

test("§ 3: mecz piłki nożnej i impreza podwyższonego ryzyka", () => {
  assert.deepEqual(r(ryz(3000)), [1, 0, 0, 1, 0]);
  assert.deepEqual(r(ryz(12000)), [1, 1, 0, 3, 1]);
  assert.deepEqual(r(ryz(45001)), [2, 2, 0, 10, 2]);
  assert.deepEqual(r(ryz(65000)), [2, 2, 0, 13, 2]);
  assert.deepEqual(r(ryz(100000)), [2, 2, 1, 17, 3]);
  assert.deepEqual(r(ryz(100001)), [2, 2, 1, 17, 4]);
  const koncertRyzyko = obliczWymogi({ rodzaj: "artystyczna", miejsce: "otwarty", uczestnicy: 3000, podwyzszoneRyzyko: true });
  assert.equal(koncertRyzyko.tabela, "§ 3");
  assert.equal(koncertRyzyko.zespolyZLekarzem, 1);
});

test("koordynator powyżej 10 000 i minimum osób", () => {
  assert.equal(std(10000).koordynator, false);
  assert.equal(std(10001).koordynator, true);
  assert.equal(std(12000).minimumOsob, 2 * 2 + 2 * 1);
});

test("próg imprezy masowej", () => {
  assert.equal(progImprezyMasowej("artystyczna", "otwarty"), 1000);
  assert.equal(progImprezyMasowej("artystyczna", "budynek"), 500);
  assert.equal(progImprezyMasowej("sportowa", "budynek"), 300);
  assert.equal(std(800).masowa, false);
  assert.throws(() => std(0));
});
