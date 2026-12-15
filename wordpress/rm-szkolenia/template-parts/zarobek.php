<?php
/** Kalkulator: ile można dorobić na szkoleniach. */
$pola = array(
	'szkolenia' => array( 'Szkoleń w miesiącu', 1, 20, 1, rmsz_opt( 'kalk_szkolenia' ), '' ),
	'osoby'     => array( 'Osób na szkoleniu', 3, 30, 1, rmsz_opt( 'kalk_osoby' ), '' ),
	'cena'      => array( 'Cena za osobę', 30, 400, 10, rmsz_opt( 'kalk_cena' ), ' zł' ),
	'koszt'     => array( 'Koszty jednego szkolenia', 0, 1000, 10, rmsz_opt( 'kalk_koszt' ), ' zł' ),
);
?>
<section class="zarobek" id="zarobek" aria-labelledby="zarobek-h">
	<div class="wrap">
		<div class="zar-head">
			<h2 id="zarobek-h">Ile możesz dorobić na szkoleniach?</h2>
			<p>Przesuń suwaki i wpisz swoje stawki. Koszty to na przykład dojazd, fantomy, materiały i sala.</p>
		</div>
		<div class="kalk" data-rm-kalk>
			<div class="suwaki">
				<?php foreach ( $pola as $k => $p ) : ?>
					<div class="suwak">
						<label for="k-<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $p[0] ); ?></label>
						<output for="k-<?php echo esc_attr( $k ); ?>" data-kalk-out="<?php echo esc_attr( $k ); ?>" data-suf="<?php echo esc_attr( $p[5] ); ?>"><?php echo esc_html( $p[4] . $p[5] ); ?></output>
						<input type="range" id="k-<?php echo esc_attr( $k ); ?>" data-kalk="<?php echo esc_attr( $k ); ?>" min="<?php echo (int) $p[1]; ?>" max="<?php echo (int) $p[2]; ?>" step="<?php echo (int) $p[3]; ?>" value="<?php echo (int) $p[4]; ?>">
					</div>
				<?php endforeach; ?>
				<div class="suwak stawka">
					<label for="k-stawka">Twoja stawka za godzinę dyżuru</label>
					<span class="pole-zl"><input type="number" id="k-stawka" data-kalk="stawka" min="1" max="500" step="1" value="<?php echo (int) rmsz_opt( 'kalk_stawka_dyzur' ); ?>" inputmode="numeric"> zł</span>
				</div>
			</div>
			<div class="wynik" aria-live="polite">
				<p class="w-l">Zostaje Ci miesięcznie, przed podatkiem</p>
				<p class="w-kwota"><span data-kalk-wynik="mies">0</span> zł</p>
				<p class="w-rok">Rocznie: <b><span data-kalk-wynik="rok">0</span> zł</b></p>
				<p class="w-dyz">To tyle, co <b><span data-kalk-wynik="godz">0</span> godzin</b> dyżuru przy Twojej stawce.</p>
				<a class="btn red" href="#zgloszenie">Chcę zacząć szkolić</a>
			</div>
		</div>
		<p class="zar-nota">Wyliczenie poglądowe. Ceny szkoleń zależą od regionu i klienta. Od przychodu trzeba odliczyć podatek i składki.</p>
	</div>
</section>
