<?php
/** Formularz zgłoszeniowy. */
$stan = isset( $_GET['zgloszenie'] ) ? sanitize_key( $_GET['zgloszenie'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
$komunikaty = array(
	'ok'   => 'Dziękujemy! Odezwiemy się na podany e-mail.',
	'brak' => 'Uzupełnij imię, poprawny e-mail i zaznacz zgodę.',
	'blad' => 'Formularz wygasł. Odśwież stronę i spróbuj jeszcze raz.',
);
?>
<section class="news-letter" id="zgloszenie" aria-labelledby="zgl-h">
	<div class="wrap">
		<div>
			<h2 id="zgl-h">Zacznij szkolić z nami</h2>
			<p>Napisz, co Cię interesuje. Pomożemy wystartować z pierwszymi szkoleniami albo wdrożyć idPlaner w Twoim zespole.</p>
		</div>
		<form class="nl-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="rmsz_zgloszenie">
			<?php wp_nonce_field( 'rmsz_zgloszenie', 'rmsz_nonce' ); ?>
			<div class="hp" aria-hidden="true"><label>Nie wypełniaj <input type="text" name="rmsz_www" tabindex="-1" autocomplete="off"></label></div>
			<label class="sr" for="z-temat">Temat</label>
			<select id="z-temat" name="rmsz_temat">
				<?php foreach ( rmsz_zgloszenie_tematy() as $k => $t ) : ?>
					<option value="<?php echo esc_attr( $k ); ?>"><?php echo esc_html( $t ); ?></option>
				<?php endforeach; ?>
			</select>
			<div class="fields">
				<label class="sr" for="z-imie">Imię</label>
				<input id="z-imie" name="rmsz_imie" type="text" placeholder="Imię" autocomplete="given-name" required>
				<label class="sr" for="z-email">Adres e-mail</label>
				<input id="z-email" name="rmsz_email" type="email" placeholder="Adres e-mail" autocomplete="email" required>
				<label class="sr" for="z-miasto">Miasto</label>
				<input id="z-miasto" name="rmsz_miasto" type="text" placeholder="Miasto" autocomplete="address-level2">
			</div>
			<label class="sr" for="z-tresc">Wiadomość</label>
			<textarea id="z-tresc" name="rmsz_tresc" rows="3" placeholder="Kilka słów o sobie (nieobowiązkowo)"></textarea>
			<label class="c"><input type="checkbox" name="rmsz_zgoda" value="1" required> Zgadzam się na kontakt w sprawie mojego zgłoszenia. Dane przetwarzamy tylko w tym celu.</label>
			<button type="submit">Wyślij zgłoszenie</button>
			<?php if ( isset( $komunikaty[ $stan ] ) ) : ?>
				<p class="nl-out <?php echo 'ok' === $stan ? 'ok' : 'zle'; ?>" role="status"><?php echo esc_html( $komunikaty[ $stan ] ); ?></p>
			<?php endif; ?>
		</form>
	</div>
</section>
