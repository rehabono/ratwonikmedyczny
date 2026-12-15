<?php
/** Zostań instruktorem – promocja pierwszapomoc.net. */
?>
<section class="sec instruktor" id="instruktor" aria-labelledby="instruktor-h">
	<div class="wrap">
		<div class="instr-grid">
			<div>
				<p class="kicker">Dla ratowników</p>
				<h2 id="instruktor-h">Zostań instruktorem pierwszej pomocy</h2>
				<p class="lead">Mniej godzin na dyżurach nie musi oznaczać mniejszych pieniędzy. Każda firma musi wyznaczyć osoby do udzielania pierwszej pomocy, a szkoły, kierowcy i rodzice szukają kogoś, kto robił to naprawdę.</p>
				<ol class="kroki">
					<li><b>Wybierz, kogo chcesz szkolić</b><span>Firmy, szkoły, przedszkola, kierowców, kluby sportowe.</span></li>
					<li><b>Prowadź zajęcia na gotowych materiałach</b><span>Nie musisz niczego przygotowywać od zera. Masz skrypt i quiz, który kursanci rozwiązują na telefonie, a Ty widzisz wyniki na żywo.</span></li>
					<li><b>Wydaj certyfikat z kodem QR</b><span>Każdy certyfikat można sprawdzić w sekundę. Wygląda profesjonalnie i chroni przed podróbkami.</span></li>
					<li><b>Zostań z kursantami w kontakcie</b><span>Materiały, skrypt i powtórki zostają u nich w telefonie. Wracają do Ciebie przy następnym szkoleniu.</span></li>
				</ol>
				<div class="acts">
					<a class="btn red" href="<?php echo esc_url( rmsz_opt( 'pa_prowadzacy_url' ) ); ?>">Wejdź do strefy prowadzących</a>
					<a class="btn" href="<?php echo esc_url( rmsz_opt( 'pa_kursant_url' ) ); ?>">Zobacz, co widzi kursant</a>
				</div>
			</div>
			<div class="cert-wrap" aria-hidden="true">
				<div class="cert">
					<div class="cert-top"><b>pierwszapomoc.net</b><span>Certyfikat</span></div>
					<p class="cert-t">Ukończenie szkolenia z pierwszej pomocy</p>
					<p class="cert-n">Anna Kowalska</p>
					<p class="cert-d">8 godzin · zajęcia praktyczne i test</p>
					<div class="cert-foot">
						<div><span>Prowadzący</span><b>ratownik medyczny</b></div>
						<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/img/qr.svg' ); ?>" alt="" width="84" height="84">
					</div>
				</div>
				<div class="quiz">
					<span class="quiz-l">Quiz na zajęciach · pytanie 4 z 10</span>
					<b>Ile uciśnięć klatki piersiowej przypada na 2 oddechy u dorosłego?</b>
					<ul><li>15</li><li class="ok">30</li><li>50</li></ul>
					<span class="quiz-r">24 z 26 osób odpowiedziało dobrze</span>
				</div>
				<p class="mock-note">Przykład. Dane są zmyślone.</p>
			</div>
		</div>

		<ul class="cechy">
			<li><?php echo rmsz_ikona( 'quiz' ); // phpcs:ignore ?><b>Quiz na zajęciach</b><span>Kursanci dołączają kodem od prowadzącego.</span></li>
			<li><?php echo rmsz_ikona( 'qr' ); // phpcs:ignore ?><b>Certyfikat z kodem QR</b><span>Do pobrania w każdej chwili, ze stroną weryfikacji.</span></li>
			<li><?php echo rmsz_ikona( 'telefon' ); // phpcs:ignore ?><b>Bez haseł</b><span>Kursant loguje się samym e-mailem, dostaje link.</span></li>
			<li><?php echo rmsz_ikona( 'teczka' ); // phpcs:ignore ?><b>Materiały i powtórki</b><span>Skrypt i krótkie powtórki zostają po szkoleniu.</span></li>
		</ul>
	</div>
</section>
