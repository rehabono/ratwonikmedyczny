/* RM Szkolenia: test tempa uciśnięć, kalkulator zarobku, menu. */
(function () {
	'use strict';
	var $ = function (s, r) { return (r || document).querySelector(s); };

	/* Menu na telefonie */
	var burger = $('.burger'), menu = $('#menu-glowne');
	if (burger && menu) {
		burger.addEventListener('click', function () {
			var o = burger.getAttribute('aria-expanded') !== 'true';
			burger.setAttribute('aria-expanded', String(o));
			menu.classList.toggle('otwarte', o);
		});
		menu.addEventListener('click', function (e) {
			if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('otwarte'); }
		});
	}

	/* Test tempa uciśnięć (RKO): 100–120 na minutę */
	var rko = $('[data-rko]');
	if (rko) {
		var btn = $('[data-rko="btn"]', rko), cv = $('[data-rko="ekg"]', rko), ctx = cv.getContext('2d');
		var elTempo = $('[data-rko="tempo"]', rko), elStan = $('[data-rko="stan"]', rko);
		var elLicz = $('[data-rko="licznik"]', rko), elIle = $('[data-rko="ile"]', rko);
		var CEL = 30, ruch = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var klik = [], ile = 0, demo = true, demoNast = 0, koniecT = 0;
		var W = 0, H = 0, buf = [], skok = 0;

		var rozmiar = function () {
			var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
			W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
			cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
			var stary = buf.slice(-W);
			buf = new Array(Math.max(0, W - stary.length)).fill(0).concat(stary);
			if (!ruch) rysuj();
		};
		var zespol = [0, -0.08, 0.05, -0.15, 1, -0.35, 0.08, 0.12, 0.16, 0.12, 0.06, 0];
		var bicie = function () { skok = zespol.length; };
		var rysuj = function () {
			var y = 0;
			if (skok > 0) { y = zespol[zespol.length - skok]; skok--; }
			buf.push(y); buf.shift();
			if (buf.length < 2) return;
			ctx.clearRect(0, 0, W, H);
			ctx.strokeStyle = 'rgba(169,182,214,.12)'; ctx.lineWidth = 1;
			for (var gx = 0; gx < W; gx += 20) { ctx.beginPath(); ctx.moveTo(gx + 0.5, 0); ctx.lineTo(gx + 0.5, H); ctx.stroke(); }
			for (var gy = 0; gy < H; gy += 20) { ctx.beginPath(); ctx.moveTo(0, gy + 0.5); ctx.lineTo(W, gy + 0.5); ctx.stroke(); }
			var stan = rko.getAttribute('data-stan');
			ctx.strokeStyle = stan === 'ok' ? '#4ADE80' : (stan ? '#FFCC00' : '#FF3B2F');
			ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
			var baza = H * 0.68, amp = H * 0.55;
			for (var x = 0; x < W; x++) { var yy = baza - buf[x] * amp; if (x) ctx.lineTo(x, yy); else ctx.moveTo(x, yy); }
			ctx.stroke();
			ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(W - 2, baza - buf[W - 1] * amp, 3.5, 0, 6.3); ctx.fill();
		};
		var stan = function (t) {
			if (!t) { rko.removeAttribute('data-stan'); return; }
			var s = t < 100 ? 'wolno' : (t > 120 ? 'szybko' : 'ok');
			rko.setAttribute('data-stan', s);
			elStan.textContent = s === 'ok' ? 'Idealnie, trzymaj to tempo' : (s === 'wolno' ? 'Za wolno, przyspiesz' : 'Za szybko, zwolnij');
		};
		var tempo = function () {
			if (klik.length < 3) return 0;
			var o = klik.slice(-6), suma = 0;
			for (var i = 1; i < o.length; i++) suma += o[i] - o[i - 1];
			return Math.round(60000 / (suma / (o.length - 1)));
		};
		var reset = function () {
			klik = []; ile = 0; demo = true; koniecT = 0;
			elTempo.textContent = '110'; elLicz.style.width = '0'; elIle.textContent = '0 z ' + CEL + ' uciśnięć';
			elStan.textContent = 'Klikaj w przycisk w rytmie uciśnięć'; stan(0);
			btn.querySelector('.rko-btn-in').textContent = 'Uciskaj';
			if (ruch) btn.classList.add('demo');
		};
		var ucisk = function () {
			var t = performance.now();
			if (koniecT) { reset(); return; }
			if (demo) { demo = false; btn.classList.remove('demo'); }
			if (klik.length && t - klik[klik.length - 1] > 2500) klik = [];
			klik.push(t); ile++;
			bicie();
			if (!ruch) { for (var k = 0; k < 14; k++) rysuj(); }
			btn.classList.add('wcisk'); setTimeout(function () { btn.classList.remove('wcisk'); }, 90);
			var tt = tempo();
			if (tt) { elTempo.textContent = tt; stan(tt); } else { elTempo.textContent = '…'; elStan.textContent = 'Jeszcze kilka uciśnięć'; }
			elLicz.style.width = Math.min(100, ile / CEL * 100) + '%';
			elIle.textContent = Math.min(ile, CEL) + ' z ' + CEL + ' uciśnięć';
			if (ile >= CEL) {
				koniecT = t;
				var ok = tt >= 100 && tt <= 120;
				elStan.textContent = ok ? 'Brawo! 30 uciśnięć w dobrym tempie. Teraz 2 oddechy.' : 'Koniec serii. Tempo ' + tt + '/min, celuj w 100–120.';
				btn.querySelector('.rko-btn-in').textContent = 'Jeszcze raz';
			}
		};
		btn.addEventListener('pointerdown', function (e) { if (e.button === 0) { e.preventDefault(); ucisk(); } });
		btn.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) ucisk(); } });
		document.addEventListener('keydown', function (e) {
			if (e.key !== ' ' || e.repeat || e.target !== document.body) return;
			var r = rko.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
			e.preventDefault(); ucisk();
		});
		rozmiar(); window.addEventListener('resize', function () { rozmiar(); if (ruch) rysuj(); });
		reset();
		var ostatni = 0;
		var petla = function (t) {
			if (demo && ruch && t >= demoNast) { bicie(); demoNast = t + 545; }
			if (t - ostatni >= 16) { rysuj(); rysuj(); ostatni = t; }
			requestAnimationFrame(petla);
		};
		if (ruch) requestAnimationFrame(petla); else { bicie(); for (var i = 0; i < 40; i++) rysuj(); }
	}

	/* Kalkulator zarobku */
	var kalk = $('[data-rm-kalk]');
	if (kalk) {
		var nf = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
		var v = function (k) { var el = $('[data-kalk="' + k + '"]', kalk); return Math.max(0, parseFloat(el.value) || 0); };
		var licz = function () {
			['szkolenia', 'osoby', 'cena', 'koszt'].forEach(function (k) {
				var o = $('[data-kalk-out="' + k + '"]', kalk); o.textContent = nf.format(v(k)) + (o.getAttribute('data-suf') || '');
			});
			var mies = Math.max(0, v('szkolenia') * (v('osoby') * v('cena') - v('koszt')));
			var st = v('stawka') || 1;
			$('[data-kalk-wynik="mies"]', kalk).textContent = nf.format(mies);
			$('[data-kalk-wynik="rok"]', kalk).textContent = nf.format(mies * 12);
			$('[data-kalk-wynik="godz"]', kalk).textContent = nf.format(Math.round(mies / st));
		};
		kalk.addEventListener('input', licz);
		licz();
	}
})();
