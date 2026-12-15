<?php
/** Historie instruktorów. */
$q = new WP_Query( array(
	'post_type'      => 'rmsz_historia',
	'posts_per_page' => 3,
	'no_found_rows'  => true,
) );
?>
<section class="historie" id="historie" aria-labelledby="historie-h">
	<div class="wrap">
		<div class="head">
			<div>
				<h2 id="historie-h">Ratownicy, którzy szkolą</h2>
				<p>Prawdziwe historie ludzi z karetek, którzy po dyżurach uczą innych ratować życie.</p>
			</div>
			<?php if ( $q->have_posts() ) : ?>
				<a class="btn" href="<?php echo esc_url( get_post_type_archive_link( 'rmsz_historia' ) ); ?>">Wszystkie historie</a>
			<?php endif; ?>
		</div>
		<?php if ( $q->have_posts() ) : ?>
			<div class="hist-grid">
				<?php
				while ( $q->have_posts() ) :
					$q->the_post();
					get_template_part( 'template-parts/karta-historii' );
				endwhile;
				wp_reset_postdata();
				?>
			</div>
		<?php else : ?>
			<div class="hist-pusto">
				<p class="quote">„Na dyżurze ratuję jednego człowieka. Na szkoleniu uczę dwudziestu.”</p>
				<div>
					<p>Tu pokażemy ratowników, którzy prowadzą szkolenia. Szkolisz już? Opowiedz, jak to się zaczęło. Najciekawsze historie opiszemy i pokażemy na stronie.</p>
					<a class="btn red" href="#zgloszenie">Opowiedz swoją historię</a>
				</div>
			</div>
		<?php endif; ?>
	</div>
</section>
