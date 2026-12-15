<?php
get_header();
while ( have_posts() ) :
	the_post();
	$hist = 'rmsz_historia' === get_post_type();
	$opis = $hist
		? implode( ' · ', array_filter( array( get_post_meta( get_the_ID(), 'rmsz_rola', true ), get_post_meta( get_the_ID(), 'rmsz_miasto', true ) ) ) )
		: get_the_date( 'j F Y' );
	?>
	<main>
		<?php get_template_part( 'template-parts/naglowek-strony', null, array( 'tytul' => get_the_title(), 'opis' => '<p>' . esc_html( $opis ) . '</p>' ) ); ?>
		<article class="wrap tresc sec">
			<?php if ( has_post_thumbnail() ) : ?>
				<figure class="okladka"><?php the_post_thumbnail( 'large' ); ?></figure>
			<?php endif; ?>
			<?php if ( $hist && get_post_meta( get_the_ID(), 'rmsz_cytat', true ) ) : ?>
				<p class="quote">„<?php echo esc_html( get_post_meta( get_the_ID(), 'rmsz_cytat', true ) ); ?>”</p>
			<?php endif; ?>
			<?php the_content(); ?>
			<?php if ( $hist ) : ?>
				<div class="cta-box">
					<p><b>Też chcesz szkolić?</b> Zacznij z systemem pierwszapomoc.net.</p>
					<a class="btn red" href="<?php echo esc_url( home_url( '/#zgloszenie' ) ); ?>">Chcę szkolić</a>
				</div>
			<?php endif; ?>
		</article>
	</main>
	<?php
endwhile;
get_footer();
