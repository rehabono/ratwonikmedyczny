/* RM Szkolenia: zegar, pogoda z odzieżą, kalkulator zarobku, menu. */
(function () {
	'use strict';
	var $ = function (s, r) { return (r || document).querySelector(s); };
	var cfg = window.RM || {};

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

	/* Zegar */
	var hh = $('[data-rm="hh"]');
	if (hh) {
		var mm = $('[data-rm="mm"]'), ss = $('[data-rm="ss"]'), dt = $('[data-rm="data"]');
		var p = function (n) { return String(n).padStart(2, '0'); };
		var tick = function () {
			var d = new Date();
			hh.textContent = p(d.getHours()); mm.textContent = p(d.getMinutes()); ss.textContent = p(d.getSeconds());
			dt.textContent = d.toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
		};
		tick(); setInterval(tick, 1000);
	}

	/* Pogoda (Open-Meteo, bez klucza) */
	var box = $('[data-rm-pogoda]');
	if (box) {
		var MIASTA = {
			'Białystok': [53.13, 23.16], 'Bydgoszcz': [53.12, 18.01], 'Gdańsk': [54.35, 18.65], 'Gorzów Wielkopolski': [52.73, 15.24],
			'Katowice': [50.26, 19.02], 'Kielce': [50.87, 20.63], 'Kraków': [50.06, 19.94], 'Lublin': [51.25, 22.57],
			'Łódź': [51.76, 19.46], 'Olsztyn': [53.78, 20.49], 'Opole': [50.68, 17.93], 'Poznań': [52.41, 16.93],
			'Rzeszów': [50.04, 22.0], 'Szczecin': [53.43, 14.55], 'Toruń': [53.01, 18.6], 'Warszawa': [52.23, 21.01],
			'Wrocław': [51.11, 17.04], 'Zielona Góra': [51.94, 15.51], 'Żary': [51.64, 15.14]
		};
		var KODY = {
			0: 'Bezchmurnie', 1: 'Prawie bezchmurnie', 2: 'Częściowe zachmurzenie', 3: 'Pochmurno', 45: 'Mgła', 48: 'Mgła ze szronem',
			51: 'Lekka mżawka', 53: 'Mżawka', 55: 'Gęsta mżawka', 56: 'Marznąca mżawka', 57: 'Marznąca mżawka',
			61: 'Lekki deszcz', 63: 'Deszcz', 65: 'Ulewa', 66: 'Marznący deszcz', 67: 'Marznący deszcz',
			71: 'Lekki śnieg', 73: 'Śnieg', 75: 'Intensywny śnieg', 77: 'Śnieg ziarnisty',
			80: 'Przelotny deszcz', 81: 'Przelotne opady', 82: 'Gwałtowne opady', 85: 'Przelotny śnieg', 86: 'Śnieżyca',
			95: 'Burza', 96: 'Burza z gradem', 99: 'Burza z gradem'
		};
		var sel = $('[data-rm="miasto"]', box), nota = $('[data-rm="nota"]', box);
		var zapisane = null;
		try { zapisane = localStorage.getItem('rm_miasto'); } catch (e) {}
		var start = zapisane && MIASTA[zapisane] ? zapisane : (MIASTA[cfg.miasto] ? cfg.miasto : 'Warszawa');
		sel.innerHTML = '';
		Object.keys(MIASTA).forEach(function (m) {
			var o = document.createElement('option'); o.value = m; o.textContent = m; if (m === start) o.selected = true; sel.appendChild(o);
		});
		var gpsOpt = null;

		var odziez = function (t, kod, wiatr) {
			var mokro = (kod >= 51 && kod <= 67) || (kod >= 80 && kod <= 82) || kod >= 95;
			var snieg = (kod >= 71 && kod <= 77) || kod === 85 || kod === 86;
			var l;
			if (t <= 0) l = ['Koszulka termoaktywna', 'Polar', 'Kurtka zimowa', 'Spodnie ocieplane', 'Rękawiczki', 'Czapka'];
			else if (t < 8) l = ['Koszulka', 'Polar', 'Kurtka softshell', 'Spodnie'];
			else if (t < 15) l = ['Koszulka', 'Bluza softshell', 'Spodnie'];
			else if (t < 24) l = ['Koszulka', 'Spodnie lekkie'];
			else l = ['Koszulka oddychająca', 'Spodnie lekkie', 'Woda na zmianę'];
			if (mokro && l.indexOf('Kurtka zimowa') < 0) l.push('Kurtka przeciwdeszczowa');
			if (snieg) l.push('Buty z dobrą podeszwą');
			if (wiatr >= 35 && t < 15) l.push('Coś na uszy');
			return l;
		};
		var pokaz = function (d) {
			var c = d.current, t = Math.round(c.temperature_2m), o = Math.round(c.apparent_temperature);
			var minus = function (n) { return String(n).replace('-', '−'); };
			$('[data-rm="temp"]', box).textContent = minus(t) + '°';
			$('[data-rm="opis"]', box).textContent = KODY[c.weather_code] || 'Pogoda';
			$('[data-rm="opis2"]', box).textContent = 'Odczuwalna ' + minus(o) + '°, wiatr ' + Math.round(c.wind_speed_10m) + ' km/h';
			$('[data-rm="odziez"]', box).innerHTML = odziez(o, c.weather_code, c.wind_speed_10m).map(function (x) {
				var li = document.createElement('li'); li.textContent = x; return li.outerHTML;
			}).join('');
		};
		var pobierz = function (lat, lon) {
			var klucz = 'rm_wx_' + lat.toFixed(2) + '_' + lon.toFixed(2);
			try {
				var c = JSON.parse(sessionStorage.getItem(klucz) || 'null');
				if (c && Date.now() - c.t < 15 * 60 * 1000) { pokaz(c.d); return; }
			} catch (e) {}
			var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
				'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto';
			fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
				pokaz(d); nota.textContent = '';
				try { sessionStorage.setItem(klucz, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
			}).catch(function () {
				$('[data-rm="opis"]', box).textContent = 'Pogoda chwilowo niedostępna';
				$('[data-rm="opis2"]', box).textContent = 'Spróbuj za chwilę.';
			});
		};
		sel.addEventListener('change', function () {
			if (sel.value === '__gps') return;
			try { localStorage.setItem('rm_miasto', sel.value); } catch (e) {}
			var k = MIASTA[sel.value]; pobierz(k[0], k[1]);
		});
		var gps = $('[data-rm="gps"]', box);
		if (!('geolocation' in navigator)) gps.hidden = true;
		gps.addEventListener('click', function () {
			nota.textContent = 'Pytam telefon o lokalizację…';
			navigator.geolocation.getCurrentPosition(function (pos) {
				if (!gpsOpt) { gpsOpt = document.createElement('option'); gpsOpt.value = '__gps'; gpsOpt.textContent = 'Moja lokalizacja'; sel.insertBefore(gpsOpt, sel.firstChild); }
				sel.value = '__gps'; nota.textContent = '';
				pobierz(Math.round(pos.coords.latitude * 100) / 100, Math.round(pos.coords.longitude * 100) / 100);
			}, function () { nota.textContent = 'Bez zgody na lokalizację pokazuję wybrane miasto.'; }, { maximumAge: 600000, timeout: 10000 });
		});
		var k0 = MIASTA[start]; pobierz(k0[0], k0[1]);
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
