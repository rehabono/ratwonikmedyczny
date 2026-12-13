<?php
/** Tablica dyżurna: zegar, pogoda, odzież. */
$miasto = rm_opt( 'miasto' );
?>
<section class="board" aria-label="Dyżur na dziś">
	<div class="wrap">
		<div>
			<p class="lbl">Dyżur na dziś</p>
			<div class="clock" aria-hidden="true"><span data-rm="hh">--</span><span class="colon">:</span><span data-rm="mm">--</span><span class="s" data-rm="ss">--</span></div>
			<p class="date" data-rm="data">&nbsp;</p>
		</div>
		<div class="weather" data-rm-pogoda>
			<div>
				<label class="lbl" for="rm-miasto">Pogoda dla miasta</label>
				<select id="rm-miasto" class="miasto" data-rm="miasto">
					<option><?php echo esc_html( $miasto ); ?></option>
				</select>
				<div class="wx-top"><span class="temp" data-rm="temp">--°</span><div class="wx-desc"><b data-rm="opis">Wczytuję pogodę…</b><span data-rm="opis2">&nbsp;</span></div></div>
			</div>
			<div class="wear">
				<h2>Na dyżur załóż</h2>
				<ul data-rm="odziez"><li>Koszulka</li><li>Bluza softshell</li><li>Spodnie</li></ul>
			</div>
			<div class="wx-btns">
				<button class="btn" type="button" data-rm="gps">Moja lokalizacja</button>
			</div>
			<p class="wx-note" data-rm="nota" aria-live="polite"></p>
		</div>
	</div>
</section>
