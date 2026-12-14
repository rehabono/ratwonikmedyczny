<?php
/** Góra strony: hasło + interaktywny test tempa uciśnięć klatki piersiowej. */
?>
<section class="hero" aria-labelledby="hero-h">
	<div class="wrap">
		<div class="hero-txt">
			<p class="hero-k">Dla ratowników medycznych</p>
			<h1 id="hero-h">Twoja wiedza jest warta więcej niż stawka za dyżur.</h1>
			<p class="lead">Ucz pierwszej pomocy na gotowych materiałach i zarabiaj poza karetką. Dyżury i szkolenia trzymaj w jednym kalendarzu.</p>
			<div class="acts">
				<a class="btn red" href="#instruktor">Zostań instruktorem</a>
				<a class="btn" href="#zarobek">Ile możesz dorobić</a>
			</div>
		</div>
		<div class="rko" data-rko>
			<div class="rko-top">
				<p class="rko-t">Test na rozgrzewkę</p>
				<p class="rko-q">Trzymasz tempo uciśnięć?</p>
			</div>
			<canvas class="rko-ekg" data-rko="ekg" width="560" height="120" aria-hidden="true"></canvas>
			<div class="rko-dol">
				<button class="rko-btn" type="button" data-rko="btn" aria-describedby="rko-pomoc">
					<span class="rko-btn-in">Uciskaj</span>
				</button>
				<div class="rko-wynik" aria-live="polite">
					<p class="rko-tempo"><b data-rko="tempo">110</b><span>/min</span></p>
					<p class="rko-stan" data-rko="stan">Klikaj w przycisk w rytmie uciśnięć</p>
					<div class="rko-pasek" aria-hidden="true"><i data-rko="licznik"></i></div>
					<p class="rko-ile" data-rko="ile">0 z 30 uciśnięć</p>
				</div>
			</div>
			<p class="rko-pomoc" id="rko-pomoc">Prawidłowo: 100–120 uciśnięć na minutę. Możesz też naciskać spację. Pokaż to kursantom na zajęciach.</p>
		</div>
	</div>
</section>
