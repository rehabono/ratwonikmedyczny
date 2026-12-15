<?php
/** Narzędzia na dyżur. */
$narzedzia = array(
	array( 'link_asystent', 'czat', 'Asystent kliniczny', 'Pytanie, objaw, postępowanie' ),
	array( 'link_leki', 'lek', 'Leki i dawkowanie', 'Farmakologia w ZRM' ),
	array( 'link_kalkulatory', 'kalk', 'Kalkulatory', 'GCS, dawki, płyny' ),
	array( 'link_checklisty', 'lista', 'Checklisty', 'Sprzęt, przekazanie, karetka' ),
);
?>
<section class="need" id="dyzur" aria-labelledby="dyzur-h">
	<div class="wrap">
		<h2 id="dyzur-h">Na dyżurze</h2>
		<form class="search" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
			<label class="sr" for="rm-szukaj">Szukaj w serwisie</label>
			<input id="rm-szukaj" type="search" name="s" placeholder="Lek, dawka, checklista, kalkulator…" autocomplete="off">
			<button class="btn red" type="submit">Szukaj</button>
		</form>
		<nav class="tools" aria-label="Narzędzia na dyżur">
			<?php foreach ( $narzedzia as $n ) : ?>
				<a href="<?php echo esc_url( rmsz_opt( $n[0] ) ); ?>"><?php echo rmsz_ikona( $n[1] ); // phpcs:ignore ?><b><?php echo esc_html( $n[2] ); ?></b><span><?php echo esc_html( $n[3] ); ?></span></a>
			<?php endforeach; ?>
		</nav>
	</div>
</section>
